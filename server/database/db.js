
// PostgreSQL bağlantısı için pg kütüphanesini import et
import pkg from 'pg';
const { Pool } = pkg;

//import dotenv from 'dotenv';  Bu yanlisdir
//dotenv.config({path: '../.env'}); Bu yanlisdir islemedi bbununla


// Pool oluştur
import dotenv from 'dotenv';
dotenv.config();

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});
console.log('DATABASE_URL:', process.env.DATABASE_URL);

// Bağlantıyı test et
pool.connect()
  .then(() => console.log('Database connected successfully!'))
  .catch(err => console.error('Database connection error: ', err.stack));
