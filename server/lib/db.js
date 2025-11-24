// import mysql from 'mysql2/promise';

// let connection;

// export const connectionDataBase = async() =>{
//     if(!connection){
//        connection = await mysql.createConnection({
//             host: "localhost",
//             user: "username",
//             password: "",
//             database: "authentification_db"
//         })
//     }
//     return connection
// }

import mysql from 'mysql2/promise';

let connection;

export const connectionDataBase = async () => {
  if (!connection) {
    try {
      connection = await mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "",
        database: "authentification_db",
      });
      console.log("Base connectée");
    } catch (err) {
      console.error("Erreur de connexion à la base :", err);
      throw err;
    }
  }
  return connection;
};
