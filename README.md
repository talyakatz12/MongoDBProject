# Toys API – Node + Mongo

## הרצה
1. npm i
2.  קובץ מוחלף ל.evn.forofer : 
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/toys
JWT_SECRET=changeme
3. npm start  שרת על http://localhost:3001

## Routes
- POST /users
- POST /users/login
- GET  /toys?skip=
- GET  /toys/search?s=&skip=
- GET  /toys/category/:cat?skip=
- GET  /toys/prices?min=&max=&skip=
- GET  /toys/single/:id
- GET  /toys/count
- POST /toys         (Header: x-api-key)
- PUT  /toys/:id     (Header: x-api-key, owner/admin)
- DELETE /toys/:id   (Header: x-api-key, owner/admin)

 <!-- בנוסף הוספתי גם קובץ Postman Collection עם כל הראוטרים שבדקתי -->
> נבדק מקומית ב־Postman על http://localhost:3001.

