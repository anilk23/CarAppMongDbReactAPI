using CarApi.DTOs;
using CarMongoDAL.DataAccess;
using CarMongoDAL.DataAccess.Repository;
using Microsoft.AspNetCore.Mvc;

namespace CarApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CarsController(IRepository carRepo) : ControllerBase
{
    [HttpGet]
    [Route("GetCars")]
    public ActionResult<IEnumerable<CarDto>> GetCars()
    {
        var cars = carRepo.GetAll();
        return Ok(cars.Select(c=> new CarDto()
        {
            Id = c.Id.ToString(),CarName =c.Name ,
             CarColor =  c.Color,
              CarModel = c.Model
        }));
    }
    
    [HttpGet]
    [Route("GetCar/{id}")]
    public ActionResult<CarDto> GetCar(string id)
    {
        var c = carRepo.GetById(id);
        return Ok( new CarDto()
        {
            Id = c.Id.ToString(),CarName = c.Name ,
            CarColor =  c.Color,
            CarModel = c.Model
        });
    }

    [HttpGet]
    [Route("GetCarsBy/{name}/{color?}/{model?}")]
    public ActionResult<CarDto> GetCarsByAll(string name,string color="",string model="")
    {
        var cars =  carRepo.GetCarsBy(name,color,model);
        return Ok(cars.Select(c=> new CarDto()
        {
            Id = c.Id.ToString(),CarName =c.Name ,
            CarColor =  c.Color,
            CarModel = c.Model
        }));
    }
    [HttpGet]
    [Route("GetCarsByModel/{model}/{name?}")]
    public ActionResult<CarDto> GetCarsByModel(string model,string name="")
    {
        var cars =  carRepo.GetCarsBy(name:name,model:model);
        return Ok(cars.Select(c=> new CarDto()
        {
            Id = c.Id.ToString(),CarName =c.Name ,
            CarColor =  c.Color,
            CarModel = c.Model
        }));
    }
    [HttpGet]
    [Route("GetCarsByColor/{color}/{model?}")]
    public ActionResult<CarDto> GetCarsByColor(string color,string model="")
    {
        var cars =  carRepo.GetCarsBy(color:color,model:model);
        return Ok(cars.Select(c=> new CarDto()
        {
            Id = c.Id.ToString(),CarName =c.Name ,
            CarColor =  c.Color,
            CarModel = c.Model
        }));
    }
    [HttpPost]
    [Route("AddCar")]
    public ActionResult<string> AddCar(CarDto car)
    {
        var id = carRepo.Add(new Car()
        {
            Id =Guid.NewGuid(),Name = car.CarName ,
            Color =  car.CarColor,
            Model = car.CarModel
        });
        return Ok(new { Id = id });
    }
    [HttpPut]
    [Route("UpdateCar")]
    public ActionResult<bool> UpdateCar(CarDto car)
    {
        var done = carRepo.Update(new Car()
        {
            Id =Guid.Parse( car.Id),Name = car.CarName ,
            Color =  car.CarColor,
            Model = car.CarModel
        });
        return Ok(new { success = done });
    }

    [HttpDelete]
    [Route("DeleteCar/{carid}")]
    public ActionResult<string> AddCar(string carid)
    {
        var done = carRepo.Delete(carid);
        return Ok(new { success = done });
    }
}