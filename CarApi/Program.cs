using CarMongoDAL.DataAccess.Repository;

var builder = WebApplication.CreateBuilder(args);
var config=builder.Configuration;

builder.Services.AddControllers();
builder.Services.AddCors(coropts =>
{
    coropts.AddPolicy("carcorspolicy",polbldr =>
    {
        polbldr.AllowAnyHeader().AllowAnyMethod().AllowAnyOrigin();
    });
});
var mongohost = Environment.GetEnvironmentVariable("MONGOHOST");
var mongoport = Environment.GetEnvironmentVariable("MONGOPORT");
builder.Services.AddScoped<IRepository,CarRepository>(isp=>
    new CarRepository( (string.IsNullOrEmpty(mongohost) ? config["MongoDb:HOST"] : mongohost)! ,
        (string.IsNullOrEmpty(mongoport) ? config["MongoDb:PORT"] : mongoport)!));
var app = builder.Build();
app.UseCors("carcorspolicy");
app.MapControllers();

app.Run();