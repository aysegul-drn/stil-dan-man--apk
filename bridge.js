const profile=JSON.parse(localStorage.getItem('styloai_app_state_v3')||'null');
if(profile && profile.edited){
 bodyInputs.forEach((f,k)=>{f.value=profile[['chest','waist','hip'][k]]});
}
if(sessionStorage.getItem('openCloset')){
 sessionStorage.removeItem('openCloset');
 show('closet');
}
const goBack=window.backTab;
window.backTab=()=>{if(goBack())return true;location.replace('index.html');return true};
