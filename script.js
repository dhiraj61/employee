let container = document.getElementById('container');

function handleSubmit() {
    let name = document.getElementById('name');
    let profession = document.getElementById('profession');
    let age = document.getElementById('age');
    let msg_ref = document.getElementById('msg_ref');
    let result = [];
    var id = 'id' + Math.random().toString(16).slice(2);

    if (name.value === '' || profession.value === '' || age.value === '') {
        msg_ref.innerHTML = `<span class="msg_error" >Error :Please Make sure All the field before adding in an emplyee</span>`;
        return;
    } else {
        msg_ref.innerHTML = `<span class="nsg_success">Success : Message Added</span>`;
    }

    let localData = JSON.parse(localStorage.getItem('data'));
    result.push({ _id: id, name: name.value, profession: profession.value, age: age.value });
    if (localData) {
        localStorage.setItem('data', JSON.stringify([...localData, ...result]));
    } else {
        localStorage.setItem('data', JSON.stringify([...result]));
    }

    createElement();
    name.value = '';
    profession.value = '';
    age.value = '';
}

function handleDelete(id){
    let resultData = JSON.parse(localStorage.getItem('data'));
    let filterData = resultData.filter((val)=>{
        return val._id !== id;
    })
    localStorage.setItem('data',JSON.stringify(filterData));
    createElement();
}

function createElement() {
    let resultData = JSON.parse(localStorage.getItem('data'));
    if (resultData.length > 0) {
        container.innerHTML = resultData.map((val, id) => {
            return ` <div class="list_box">
                    <div class="paraContainer">
                    <p>${val.name}</p>
                    <p>${val.profession}</p>
                    <p>${val.age}</p>
                    </div>
                    <button onclick="handleDelete('${val._id}')" >Delete</button>
                    </div> 
                `
        });
    }else{
        container.innerHTML = `<div class="data_not_found" >Data not found</div>`;
    }
}

createElement();