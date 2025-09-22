var taskTest = document.querySelector('.container .input-field input')
var actionButton = document.querySelector('.container .input-field button')
var listItems = document.querySelector('.container .list-items')
var taskList = []
actionButton.addEventListener('click',()=>{
    if(taskTest.value===''){
        alert('Enter task !!')
        return
    }
    taskList.push(taskTest.value)
    addToList()
    taskTest.value=''
})

function addToList(){
    listItems.innerHTML=''
    if(taskList.length===0){
        var pEle = document.createElement("p")
        pEle.classList.add('disabled')
        pEle.innerHTML='No task to be performed'
        listItems.appendChild(pEle)
    }
    else{
        for(let i=0;i<taskList.length;i++){
            let taskEle=document.createElement('div')
            taskEle.classList.add('task')
           // taskEle.classList.add('task-details')

            let taskDetailsEle=document.createElement('div')
            taskDetailsEle.classList.add('task-details')

            let checkIconEle=document.createElement('i')
            checkIconEle.classList.add('fa-regular')
            checkIconEle.classList.add('fa-circle')
            checkIconEle.setAttribute('title','Mark completed')

            checkIconEle.addEventListener('click',()=>{
                if(checkIconEle.classList.contains('fa-circle')){
                    checkIconEle.classList.remove('fa-circle')
                    checkIconEle.classList.add('fa-circle-check')
                    taskEle.classList.add('checked')
                    checkIconEle.setAttribute('title','Mark Incomplete')
                }
                else if(checkIconEle.classList.contains('fa-circle-check')){
                    checkIconEle.classList.remove('fa-circle-check')
                    checkIconEle.classList.add('fa-circle')
                    taskEle.classList.remove('checked')
                    checkIconEle.setAttribute('title','Mark incomplete')
                }
               
            })

            taskDetailsEle.appendChild(checkIconEle)

            let pEle=document.createElement('p')
            pEle.innerHTML=taskList[i]

            taskDetailsEle.appendChild(pEle)
            taskEle.appendChild(taskDetailsEle)

            let deleteIcon=document.createElement('i')
            deleteIcon.classList.add('fa-solid')
            deleteIcon.classList.add('fa-trash')
            deleteIcon.setAttribute('title','Remove Task')
            deleteIcon.addEventListener('click',()=>{
                taskEle.remove()
            })

            taskEle.appendChild(deleteIcon)

            listItems.appendChild(taskEle)

           
        }
    }
}
addToList()