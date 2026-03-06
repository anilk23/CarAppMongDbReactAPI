import axios from "axios";

var baseUrl = "http://localhost:6767/api/cars/"
function getAllCars() {
    let url = baseUrl + "getcars";
    return axios.get(url);
}
function getCarById(id) {
    let url = baseUrl + "getcarbyid/" + id;
    return axios.get(url);
}
function AddCar(car) {
    let url = baseUrl + "addcar";
    //let c = {Name:car.carName,Color:car.carColor,Model:car.carModel};
    return axios.post(url,car);
}
function UpdateCar(car) {
    let url = baseUrl + "updatecar";
    return axios.put(url,car);
}

function searchCars(name,color="",model="") {
    let url = baseUrl;
    if(name !=="" && color !=="" && model !=="")
    {
        url +=`getcarsby/${name}/${color}/${model}`;
    }
    else if (name !=="" && color !=="" && model ==="")
    {
        url +=`getcarsby/${name}/${color}`;
    }else if (name !=="" && color ==="" && model ==="")
    {
        url +=`getcarsby/${name}`;
    }
    else if (name !=="" && color ==="" && model !=="")
    {
        url +=`GetCarsByModel/${model}/${name}`;
    }else if (name ==="" && color ==="" && model !=="")
    {
        url +=`GetCarsByModel/${model}`;
    }
    else if (name ==="" && color !=="" && model !=="")
    {
        url +=`GetCarsByColor/${color}/${model}`;
    } else if (name ==="" && color !=="" && model ==="")
    {
        url +=`GetCarsByColor/${color}`;
    }
    return axios.get(url);
}

export const CarAxiosService={
    getAllCars,getCarById,AddCar,UpdateCar,
    searchCars
}