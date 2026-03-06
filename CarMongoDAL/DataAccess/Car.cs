using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace CarMongoDAL.DataAccess;

public class Car
{
    [BsonRepresentation(BsonType.String)]
    public Guid Id { get; set; }

    public string Name { get; set; } = "";
    public string Color { get; set; } = "";
    public string Model { get; set; } = "";
}