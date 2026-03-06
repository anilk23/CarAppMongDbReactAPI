using MongoDB.Bson;
using MongoDB.Bson.Serialization.Serializers;
using MongoDB.Driver;

namespace CarMongoDAL.DataAccess.Repository;


public class CarRepository : IRepository
{
    private readonly IMongoCollection<Car> carCollection;
    public CarRepository(string hostName,string port)
    {
        var mdb = $"mongodb://{hostName}:{port}";
        IMongoClient mongoClient1 = new MongoClient(mdb);
        var carDb1 = mongoClient1.GetDatabase("CarsDb");
        carCollection = carDb1.GetCollection<Car>("cars");
    }
    public IEnumerable<Car> GetAll()
    {
        var cars =  carCollection.Find(_ => true).ToList();
        return cars;    
    }

    public Car GetById(string id)
    {
        var filter=  Builders<Car>.Filter.Eq("_id", id);
        var car = carCollection.Find(filter).FirstOrDefault();
        return car;
    }

    public IEnumerable<Car> GetCarsBy(string name = "", string color = "", string model = "")
    {
        var filtername =  Builders<Car>.Filter.Regex( "Name",
            new BsonRegularExpression("^"+ name ,"i"));
        var filtercolor = Builders<Car>.Filter.Regex("Color",
            new BsonRegularExpression("^" + color, "i"));
       // var filtercolor =  Builders<Car>.Filter.Eq("Color", color);
        var filtermodel =  Builders<Car>.Filter.Eq("Model", model);
        FilterDefinition<Car> filter =null;
        if (!string.IsNullOrEmpty(name) && !string.IsNullOrEmpty(color) && !string.IsNullOrEmpty(model))
        {
            filter= Builders<Car>.Filter.And(filtername, filtercolor, filtermodel);
        }else if (!string.IsNullOrEmpty(name) && !string.IsNullOrEmpty(color) &&  string.IsNullOrEmpty(model))
        {
            filter= Builders<Car>.Filter.And(filtername, filtercolor);
        }else if (!string.IsNullOrEmpty(color) && !string.IsNullOrEmpty(model) &&  string.IsNullOrEmpty(name))
        {
            filter= Builders<Car>.Filter.And( filtercolor, filtermodel);
        }
        else if (!string.IsNullOrEmpty(name) && !string.IsNullOrEmpty(model) &&  string.IsNullOrEmpty(color))
        {
            filter= Builders<Car>.Filter.And( filtername, filtermodel);
        }
        else if (string.IsNullOrEmpty(name) && string.IsNullOrEmpty(color)  && !string.IsNullOrEmpty(model))
        {
            filter= filtermodel;
        }else if (string.IsNullOrEmpty(name) && string.IsNullOrEmpty(model) &&  !string.IsNullOrEmpty(color))
        {
            filter = filtercolor;
        }else if (string.IsNullOrEmpty(model) && string.IsNullOrEmpty(color) && !string.IsNullOrEmpty(name))
        {
            filter = filtername;
        }
        var cars = carCollection.Find(filter).ToList();
        return cars;
    }

    public string Add(Car car)
    {
        carCollection.InsertOne(car);
        return car.Id.ToString();
    }

    public bool Update(Car car)
    {
        var filter = Builders<Car>.Filter.Eq("_id", car.Id.ToString());
        var update = Builders<Car>.Update.Set("Name", car.Name)
            .Set(c=>c.Model,car.Model)
            .Set(c=>c.Color,car.Color);
        var result = carCollection.UpdateOne(filter, update);
        return result.ModifiedCount > 0;
    }

    public bool Delete(string id)
    {
      var delres=  carCollection.DeleteOne(Builders<Car>.Filter.Eq("_id", id));
        return delres.DeletedCount > 0;
    }
}