const imageEl = document.getElementById("current-Image");
const leftButton = document.getElementById("left-button");
const rightButton = document.getElementById("right-button");
const imageTitle = document.getElementById("image-title");
const imageArr = [
  {
    id: 1,
    title: "image 1",
    imageLink:
      "https://img.freepik.com/free-photo/african-woman-teaching-children-class_23-2148892563.jpg?w=1380&t=st=1696246506~exp=1696247106~hmac=491e89eb1b6b8e024e100466d833df2cfcab3fa1cd4436cad73333ae13a06c31",
  },
  {
    id: 2,
    title: "image 2",
    imageLink:
      "https://img.freepik.com/free-photo/young-man-learning-virtual-classroom_23-2149200179.jpg?w=1380&t=st=1696246574~exp=1696247174~hmac=0d5f7e16151d21cc1846d75af9a8c9c7b7bc61a7d6f64c45f109729472603f50",
  },
  {
    id: 3,
    title: "image 3",
    imageLink:
      "https://img.freepik.com/premium-photo/middle-aged-confident-teacher-casualwear-standing-by-blackboard-lecture-hall-looking-group-students-ready-answer_274679-18850.jpg?w=1380",
  },
  {
    id: 4,
    title: "image 4",
    imageLink:
      "https://img.freepik.com/premium-photo/images-graduates-are-celebrating-graduation-put-hand-up_28283-7.jpg?w=1380",
  },
  {
    id: 5,
    title: "image 5",
    imageLink:
      "https://img.freepik.com/free-photo/education-academy-certification-curriculum-icon_53876-121144.jpg?w=1380&t=st=1696246738~exp=1696247338~hmac=3d2f1d605acaf1cbff0a39b0f3c947f7905a4571c09ed0d80bbef4f04208e6c7",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  imageEl.src = imageArr[0].imageLink;
  imageEl.alt = imageArr[0].title;
  imageEl.dataset.id = imageArr[0].id;
  imageTitle.textContent = imageArr[0].title
});

let imageIndex = 0;

const updateImage = (e) => {
  const { id: buttonType } = e.target;
  console.log("buttonType", buttonType);
  const currentImageId = imageEl.dataset.id - 1;
  console.log("currentImageId", currentImageId);
    
  if (buttonType === "right-button") {
    if(imageIndex === 4) {
        imageIndex = 0
    }else{
        imageIndex++;
    }
  } else {
    if(imageIndex === 0){
        imageIndex = 4
    }else{
        imageIndex--;
    }
  }
  console.log("imageIndex", imageIndex);
  imageEl.src = imageArr[imageIndex].imageLink;
  imageEl.alt = imageArr[imageIndex].title;
  imageEl.dataset.id = imageArr[imageIndex].id;
  imageTitle.textContent = imageArr[imageIndex].title
};

leftButton.addEventListener("click", updateImage);
rightButton.addEventListener("click", updateImage);
