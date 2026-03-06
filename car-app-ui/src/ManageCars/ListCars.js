import React, { useEffect, useState } from 'react'
import "./CSS/CarList.module.css";
import { CarAxiosService } from './Services/CarAxiosService';
export const ListCars = (props) => {
  let cars=null;
  
    cars = props?.cars;
   let load= props?.reload;
    let [editRowId,setEditRowId]=useState("");
    let [isEdit,setIsEdit]=useState(false);
   let [editRow,setEditRow]=useState({});
  function carUpdate(id ,evt) {
    editRow.id=editRowId;
      // alert(JSON.stringify(editRow))
    CarAxiosService.UpdateCar(editRow).then(resp=>{
         setIsEdit(false);
         setEditRowId("");
        setEditRow({});
        load();
    }).catch(er=>console.log(er));
  }

function cancelUpdate(id,evt) {
   setIsEdit(false);
   setEditRowId("");
    setEditRow({});
}
  //alert(JSON.stringify(cars))
  function carEdit(car,evt) {
    setEditRowId(car.id);
    setIsEdit(true);
    setEditRow({...editRow,id: car.id,carName: car.carName,carColor: car.carColor, carModel:car.carModel});
  }
  
  function carChange(evt) {
    let {id,value}=evt.target;
    setEditRow({...editRow,[id]:value})
  }
    let carlist= cars.map(c=>
      {
        
     return <tr key={c.id}><td> {isEdit && c.id===editRowId  ? <input type='text' id="carName" defaultValue={c.carName} onChange={carChange}/> : c.carName}</td><td>{isEdit && c.id===editRowId ? <input type='text' id="carColor" defaultValue={c.carColor} onChange={carChange}/> : c.carColor}</td><td>{isEdit && c.id===editRowId ? <input type='text' id="carModel" defaultValue={c.carModel} onChange={carChange}/> : c.carModel}</td><td>{isEdit && c.id===editRowId ? <><input type='button' key="upd"  value="Update" onClick={(evt)=> carUpdate(c.id,evt)}/><input type='button'  value="Cancel" key="cancel" onClick={(evt)=> cancelUpdate(c.id,evt)}/></> : <input type='button' value="Edit" onClick={(evt)=> carEdit(c,evt)}/>}</td></tr>
    })
  return (
   
        <table border={1}  width="95%" className='lstCar' style={{borderCollapse:"collapse"}}>
          <thead>
            <tr>
              <th width="40%">Name</th>
              <th width="20%">Color</th>
              <th width="10%">Model</th>
              <th width="30%">
                
              </th>
            </tr>
          </thead>
          <tbody>
              {carlist}
          </tbody>
        </table>
  )
}
