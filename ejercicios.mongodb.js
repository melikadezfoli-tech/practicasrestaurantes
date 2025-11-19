use('taller')
//1.Mostrar todos los documentos de la colección restaurantes
db.restaurantes.find()

//2.Mostrar los campos restaurant_id, nombre, distrito y cocina, 
// pero excluya el campo _id para todos los documentos de la colección restaurantes
db.restaurantes.find({},{restaurant_id:1, name:1, borough:1, cuisine:1, _id:0})

//3.Mostrar los primeros 5 restaurantes que se encuentran en el distrito Bronx
db.restaurantes.find({borough:"Bronx"},{restaurant_id:1, name:1, cuisine:1, borough:1, _id:0}).limit(2)

//4.Devolver los restaurantes que lograron una puntuación 
// superior a 80 pero inferior a 100
db.restaurantes.find({$and:[{"grades.score":{$gt:80}}, {"grades.score":{$lt:100}}]})

//5.Devolver los restaurantes que se ubican en un valor de latitud inferior a -95.754168
db.restaurantes.find({"address.coord":{$gt:-95.754168, }}, {"address.coord":1})

//6.Devolver los restaurantes que no preparan cocina americana y lograron una puntuación 
// superior a 70 y se ubicaron en una longitud inferior a -65.754168. Nota: Realice esta 
// consulta sin usar el operador $and
db.restaurantes.find(
    {cuisine:{$not:{$eq:"American "}},
    "grades.score":{$gt:70},
    "address.coord":{$lt:-65.754168, }
})

//7.Devolver los restaurantes que no preparan cocina americana y lograron un punto de 
// calificación 'A' que no pertenece al distrito de Brooklyn. El documento debe mostrarse 
// según la cocina en orden descendente.
db.restaurantes.find(
    {cuisine:{$not:{$eq:"American "}},
    "grades.grade":{$eq:"A"},
    borough:{$not:{$eq:"Brooklyn"}}
}).sort({cuisine:-1})

//8.Devolver los restaurantes que pertenecen al distrito Bronx y preparan platos 
// americanos o chinos
db.restaurantes.find(
    {$or:[{cuisine:"chinese"},{cuisine:"American "}]},
    {borough:"Bronx"}
)
//9.Devolver ID del restaurante, nombre, distrito y la cocina para aquellos restaurantes 
// que pertenecen al distrito de Staten Island o Queens o Bronx o Brooklyn
db.restaurantes.find(
    {$or:[{borough:"chineseStaten Island"},{borough:"Queens"},{borough:"Bronx"},{borough:"Brooklyn"}]},
    {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
)

//10.Devolver ID del restaurante, nombre, distrito y la cocina de aquellos restaurantes que lograron una 
// puntuación que no supere los 10
db.restaurantes.find(
    {"grades.score":{$lt:10}},
    {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
)

//11.Devolver ID del restaurante, el nombre y las calificaciones del restaurante para aquellos
//  restaurantes que obtuvieron una calificación de "A" y obtuvieron un puntaje de 11 en una 
// fecha ISO "2014-08-11T00: 00: 00Z" entre muchas fechas de encuesta
db.restaurantes.find(
    {"grades.grade":{$eq:"A"}},
    {restaurant_id:1, name:1, score:1, _id:0}
)