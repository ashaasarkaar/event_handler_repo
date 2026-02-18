//event handler add with button at first
document.getElementById('btn-comment')
    .addEventListener('click', function () {
        const commentBox = document.getElementById('comment-box');
        const commentBoxValue = commentBox.value;

        //find parent
        const parentValue = document.getElementById('comment');
        console.log(parentValue);

        //create child element
        const createChild = document.createElement('p');
        createChild.classList.add('comment-text');
        createChild.innerText = commentBoxValue;

        //append child inside parent
        const finalOutput = parentValue.appendChild(createChild);
        
        //clear text area
        commentBox.value = '';
    })