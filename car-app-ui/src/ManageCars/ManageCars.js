import React, { useState,useEffect } from 'react'
import { ListCars } from './ListCars'
import { CarAxiosService } from "./Services/CarAxiosService";
export const ManageCars = () => {
  let [carList,setCarList] =useState([]);
  let [car,setCar]=useState({});
  let [errMsg,setErrMsg]=useState("");
 let [srchName,setSrchName]=useState("");
 let [srchColor,setSrchColor]=useState("");
 let [srchModel,setSrchModel]=useState("");

  function carInput(txt) {
    var {id,value}=txt.target;
    setCar({...car,[id]:value});  
   // alert(JSON.stringify(car))    ;                                               
  }

  function loadCars() {
    CarAxiosService.getAllCars().then(resp=>{
        setCarList(resp.data);
      }).catch(er=>console.log(er));
  }
  useEffect(() => {
    if(carList.length ===0)
    {                                               
      loadCars();
    }
  
    return () => {
      
    }
  }, [])
  
  function searchCars() {
    // if(srchName ==="")
    // {
    //   setErrMsg("Name has to be provided to search");
    //   return;
    // }
   // setErrMsg("");
    if(srchName ==="" && srchColor==="" && srchModel ==="")
    {
      loadCars();
      return;
    }

      CarAxiosService
      .searchCars(srchName,(srchColor === "" ? "" : srchColor),(srchModel === "" ? "" : srchModel))
      .then(resp=>{
          setCarList(resp.data);
      }).catch(er=>console.log(er));
  }

  function searchInput(evt) {
    let {id,value}=evt.target;
    if(id ==="searchName")
    {
      setSrchName(value);
    }else if(id==="searchColor")
    {
      setSrchColor(value);
    }else if(id === "searchModel")
    {
      setSrchModel(value);
    }
  }


  function addCar() {
    // if(carList.length ==0)
    // {
    //   car.id=1;
    // }else
    // {
    //   var carids= carList.map(c=>c.id);
    //   var maxid= Math.max(...carids);
    //   var nxtid= maxid+1;
    //   car.id=nxtid;
    // }
    //alert(JSON.stringify(car));
   let carDto = {CarName:car.carName,CarColor:car.carColor,CarModel:car.carModel};
      CarAxiosService.AddCar(carDto).then(resp=>{
        //alert(JSON.stringify(resp));
        car.id=resp.data.id;
        setCarList([...carList,car]);
        setCar({carName:"",carColor:"",carModel:""})
      }).catch(er=> console.log(er))
    
  }
  return (
    <>
    <h4>Search and display</h4>
    <br></br>
                    
    <div id="dispsearch">
      <div id="divNewCarContainer">
        <div className='newCar'>
            <table cellPadding={5}>
              <tbody>
              <tr>
                <th>Name</th>
                <td>
                  <input type='text' id="carName" defaultValue={car.carName}
                  onChange={carInput}/>
                </td>
              </tr>
              <tr>
                <th>Color</th>
                <td>
                  <input type='text' id="carColor"
                  defaultValue={car.carColor}
                  onChange={carInput}/>
                </td>
              </tr>
              <tr>
                <th>Model</th>
                <td>
                  <input type='number' id="carModel"
                  defaultValue={car.carModel}
                  onChange={carInput}/>
                </td>
              </tr>
              <tr>
                <td colSpan={2} align='center'>
                  <button type='button'
                  onClick={addCar}>Add</button>
                </td>
              </tr>
              </tbody>
            </table>
        </div>
    </div>    
    <br></br>
        <div>                                                     
          <span>Name</span>
          <input type='text' id="searchName" 
          onChange={searchInput}/>
           <span>Color</span>
          <input type='text' id="searchColor" 
          onChange={searchInput}/>
           <span>Model</span>
          <input type='text' id="searchModel" 
          onChange={searchInput}/>
          <button type='button'
          onClick={searchCars}>Search</button>
        </div>
        <br/>
        <div>
          <span style={{color:"red",fontWeight:"bold"}}>{errMsg}</span>
        </div>
          <br/>
          <br/>
    <div id="carListContainer">
      {carList.length >0 ?
      <div className='listCars'>
        <ListCars cars={carList} reload={loadCars}></ListCars>
        </div>
        :
        <div></div>}
    </div>
    </div>
  
    </>
  )
}
