name_of_the_guest_array=[];
function submit()
{
    var name_1=document.getElementById("name_of_the_guest_1").value;
    var name_2=document.getElementById("name_of_the_guest_2").value;
var name_3=document.getElementById("name_of_the_guest_3").value;
var name_4=document.getElementById("name_of_the_guest_4").value;
var name_5=document.getElementById("name_of_the_guest_5").value;
var name_6=document.getElementById("name_of_the_guest_6").value;
var name_7=document.getElementById("name_of_the_guest_7").value;
var name_8=document.getElementById("name_of_the_guest_8").value;





name_of_the_guest_array.push(name_1)
name_of_the_guest_array.push(name_2)
name_of_the_guest_array.push(name_3)
name_of_the_guest_array.push(name_4)
name_of_the_guest_array.push(name_5)
name_of_the_guest_array.push(name_6)
name_of_the_guest_array.push(name_7)
name_of_the_guest_array.push(name_8)





console.log(name_of_the_guest_array);


document.getElementById("display_name").innerHTML=name_of_the_guest_array;
document.getElementById("submit_button").style.display="none"
document.getElementById("sort_button").style.display="inline-block"
}

function sorting()
{
    name_of_the_guest_array.sort();
    console.log("name_of_the_guest_array")
    document.getElementById("display_name").innerHTML=name_of_the_guest_array;
}





