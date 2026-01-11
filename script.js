
  const cityName=document.querySelector("#city");
  const temp=document.querySelector(".temp");
  const time=document.querySelector("#time");
  const condition=document.querySelector("#cdn");
  const form=document.querySelector("#btn");
  const searchField=document.querySelector("#searchA");

 
 form.addEventListener('click',searchField1);
  console.log(form,searchField.value)

let target='Mumbai'
const loadData= async (targetLocation)=>{
    let api=`http://api.weatherapi.com/v1/current.json?key=1b2b2ac7888e48b694c172820253012&q=${targetLocation}&aqi=no`;
   let fdata= await fetch(api);
   let data=await fdata.json();
    
    let locationName=data.location.name;
    let temp=data.current.temp_c;
    let condition=data.current.condition.text
    let raw= Date();
    let arr=raw.split(" ");
    const hours=new Date().getHours();
    const minute=new Date().getMinutes();
    let time=`${hours}:${minute} ${arr[2]} ${arr[1]} ${arr[3]}`;
    
    updateData(temp,locationName,time,condition)
    
}

 function searchField1(e){
    e.preventDefault();

    target=searchField.value;
    loadData(target);
    console.log(target)
}

const updateData=(temperature,location,timet,cdn)=>{
    cityName.innerText=location;
    temp.innerText=temperature;
    time.innerText=timet;
    condition.innerText=cdn;
    
    
}

loadData(target)