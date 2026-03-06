namespace CarMongoDAL.DataAccess.Repository;

public interface IRepository
{
    IEnumerable<Car> GetAll();
    Car GetById(string id);
    IEnumerable<Car> GetCarsBy(string name="",string color="",string model="");
    string Add(Car car);
    bool Update(Car car);
    bool Delete(string id);
}