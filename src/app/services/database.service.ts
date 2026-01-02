import { Injectable } from '@angular/core'; 
import { Capacitor } from '@capacitor/core'; 
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from 
'@capacitor-community/sqlite'; 
import { Etudiant } from 'src/app/models/etudiant.model';
@Injectable({ 
  providedIn: 'root' 
}) 
export class DatabaseService { 
  private db: SQLiteDBConnection | null = null; 
  private isWeb = false; 
  private mockEtudiants: Etudiant[] = []; 
  private dbReady = false; 
  private sqliteConnection!: SQLiteConnection; 
  constructor() { 
    this.sqliteConnection = new SQLiteConnection(CapacitorSQLite); 
  } 
  async initializeDatabase() { 
    try { 
      this.isWeb = Capacitor.getPlatform() === 'web'; 
 
      if (this.isWeb) { 
        console.log('WEB MODE: Mock data (no SQLite)'); 
        this.dbReady = true; 
        return; 
      } 
      // Mobile: vraie SQLite (API CORRIGÉE) 
      await this.sqliteConnection.createConnection( 
        'gestion_etudiants', 
        false, 
        'no-encryption', 
        1, 
        false 
      ); 
      this.db = await 
this.sqliteConnection.retrieveConnection('gestion_etudiants', false); 
      if (!this.db) throw new Error('Cannot retrieve DB connection'); 
      await this.db.open(); 
      const createTableSQL = ` 
        CREATE TABLE IF NOT EXISTS etudiants ( 
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
          nom TEXT NOT NULL, 
          prenom TEXT NOT NULL, 
          email TEXT UNIQUE
        )
     `; 
      await this.db.execute(createTableSQL); 
 
      this.dbReady = true; 
      console.log('SQLite OK (mobile)'); 
    } catch (e) { 
      console.error('initDb error:', e); 
      this.dbReady = false; 
    } 
  } 
  isDbReady(): boolean { 
    return this.dbReady; 
  } 
  async getEtudiants(): Promise<Etudiant[]> { 
    try { 
      if (this.isWeb) return this.mockEtudiants; 
 
      if (!this.db) return []; 
      const res = await this.db.query('SELECT * FROM etudiants ORDER BY nom ASC'); 
      return res.values as Etudiant[] || []; 
    } catch (e) { 
      console.error('getEtudiants error:', e); 
      return []; 
    } 
  } 
  async getEtudiantById(id: number): Promise<Etudiant | undefined> { 
    try { 
      if (this.isWeb) { 
        return this.mockEtudiants.find(e => e.id === id); 
      } 
      if (!this.db) return undefined; 
      const res = await this.db.query('SELECT * FROM etudiants WHERE id = ?', [id]); 
      return (res.values as Etudiant[])[0]; 
    } catch (e) { 
      console.error('getEtudiantById error:', e); 
      return undefined; 
    } 
  } 
async addEtudiant(etudiant: Omit<Etudiant, 'id'>): Promise<Etudiant | null> { 
  try { 
    if (this.isWeb) { 
      const newEtudiant: Etudiant = { 
        id: Date.now(), 
        ...etudiant 
      }; 
      this.mockEtudiants.push(newEtudiant); 
      console.log(' Mock ajouté:', newEtudiant); 
        return newEtudiant; 
    } 
    if (!this.db) throw new Error('DB not ready'); 
    const result = await this.db.run( 
      'INSERT INTO etudiants (nom, prenom, email) VALUES (?, ?, ?)', 
      [etudiant.nom, etudiant.prenom, etudiant.email] 
    ); 
    const newId = Date.now(); 
    console.log('SQLite ajouté, ID:', newId, 'changes:', result.changes); 
    return { id: newId, ...etudiant }; 
  } catch (e) { 
    console.error('addEtudiant error:', e); 
    return null; 
  } 
} 
async updateEtudiant(etudiant: Etudiant): Promise<boolean> { 
  try { 
    if (this.isWeb) { 
      const index = this.mockEtudiants.findIndex(e => e.id === etudiant.id); 
      if (index > -1) { 
        this.mockEtudiants[index] = etudiant; 
        return true; 
      } 
      return false; 
    } 
    if (!this.db) return false; 
    const result = await this.db.run( 
      'UPDATE etudiants SET nom = ?, prenom = ?, email = ? WHERE id = ?', 
      [etudiant.nom, etudiant.prenom, etudiant.email, etudiant.id] 
    ); 
    return Number(result.changes) > 0;  
  } catch (e) { 
    console.error('updateEtudiant error:', e); 
    return false; 
  } 
} 
async deleteEtudiant(id: number): Promise<boolean> { 
  try { 
    if (this.isWeb) { 
      const index = this.mockEtudiants.findIndex(e => e.id === id); 
      if (index > -1) { 
        this.mockEtudiants.splice(index, 1); 
        return true; 
      } 
      return false; 
    } 
    if (!this.db) return false; 
    const result = await this.db.run('DELETE FROM etudiants WHERE id = ?', [id]);
      return Number(result.changes) > 0;  
  } catch (e) { 
    console.error('deleteEtudiant error:', e); 
    return false; 
  } 
} 
}
