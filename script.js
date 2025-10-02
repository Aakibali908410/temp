const checkBoxList=document.querySelectorAll(".check-box");
const inputFields=document.querySelectorAll('.ip');
const errLabel=document.querySelector('.error-label');
const progValue=document.querySelector('.prog-val');
const progLabel=document.querySelector('.prog-label')

const Allqoutes =[
    'Raise the bar by completing your goals!',
    'Well begun is half done!',
    'Just a step away, keep going!',
    'Whoa! You just completed all the goals, time for chill :D',
]
const allGoals=JSON.parse(localStorage.getItem('allGoals')) || {
    first:{
        name: '',
        completed: false,
    },
    second:{
        name: '',
        completed: false,
    },
    third:{
        name: '',
        completed: false,
    },
}

let completedGoalsCounts=Object.values(allGoals).filter((goal)=> goal .completed).length
progLabel.innerText=Allqoutes[completedGoalsCounts]
progValue.style.width=`${completedGoalsCounts/3*100}%`
progValue.firstElementChild.innerText=`${completedGoalsCounts}/3 completed`



checkBoxList.forEach((checkBox)=>{
    checkBox.addEventListener('click',(e)=>{
        const AllgoalAdded=[...inputFields].every(function(input){
            console.log(input.value)
            return input.value;
        })
            if(AllgoalAdded){
                checkBox.parentElement.classList.toggle('completed')
                // progValue.style.width='33.33%';
                const inputId = checkBox.nextElementSibling.id
                allGoals[inputId].completed= !allGoals[inputId].completed
                completedGoalsCounts=Object.values(allGoals).filter((goal)=> goal .completed).length
                progValue.style.width=`${completedGoalsCounts/3*100}%`
                progValue.firstElementChild.innerText=`${completedGoalsCounts}/3 completed`
                progLabel.innerText=Allqoutes[completedGoalsCounts]

                localStorage.setItem('allGoals',JSON.stringify(allGoals))
            }
            else{
                errLabel.style.display='block';
            }
    })
})
inputFields.forEach((input)=>{

    if(allGoals[input.id]) {
        input.value = allGoals[input.id].name;
    }
    if(allGoals[input.id].completed){
        input.parentElement.classList.add('completed')
    }
    input.addEventListener('focus',()=>{
        errLabel.style.display='none';
    })
    input.addEventListener('input',(e)=>{
        if(allGoals[input.id].completed){
        input.value=allGoals[input.id].name
        return
    }
        allGoals[input.id]={
            name: input.value,
        }
        localStorage.setItem('allGoals', JSON.stringify(allGoals))
        
    })
})
