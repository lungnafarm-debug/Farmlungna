
function save(){
 const data={
  mode:"schedule",
  schedule:enable.checked,
  hour:Number(hour.value),
  minute:Number(minute.value),
  duration:Number(duration.value),
  zone1:z1.checked,
  zone2:z2.checked,
  zone3:z3.checked
 };
 console.log(data);
}
