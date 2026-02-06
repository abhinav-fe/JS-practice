// Nagarro online test
// remove the subject's marks which has the lowest average for all the students
const scoreAverageWithoutMinimumMarks = (noOfSubject, noOfStudent, scoresArrForStu) => {
    const scoreArrMap = {}
    const mapScoreToArray = (scoreArr) => {
        scoreArr.forEach((score, i) => {
            if(scoreArrMap[i]) {
                scoreArrMap[i].push(score)
            } else{
                scoreArrMap[i] = [score]
            }
        });
    }

    scoresArrForStu.forEach((scoreArr) => {
        mapScoreToArray(scoreArr)
    })

    let subject;
    let lowestScoreAvg = 0
    

    const getAverageOfArrayExcludingOneIndex = (arr, excludingIndex=null) => {
        let totalScore = 0;
        arr.forEach((score, i) => {
            if(i != excludingIndex){
                totalScore += score
            }
        })
        return Number((totalScore/arr.length).toFixed(2));
    }

    for(const sub in scoreArrMap) {
        let scoreAvg = getAverageOfArrayExcludingOneIndex(scoreArrMap[sub])
        console.log(sub, scoreAvg);
        if(lowestScoreAvg === 0 || lowestScoreAvg>scoreAvg){
            lowestScoreAvg = scoreAvg
            subject=sub
        }
    }
    console.log(Object.values(scoreArrMap));
    console.log(`${subject}th Subject`);

    let result = [];

    scoresArrForStu.forEach((scoreArr) => {
        let scoreAvg = getAverageOfArrayExcludingOneIndex(scoreArr,subject)
        result.push(scoreAvg)
    })

    return result
}

// console.log(scoreAverageWithoutMinimumMarks(3,3,[[23,34,67], [34,67,54], [56,78,89]])); 
// console.log(scoreAverageWithoutMinimumMarks(3,5,[[52,67,56,89,56], [90,67,54,65,67], [56,78,98,34,67]])); 



// Find the max. distance between two occurrences of a char in a string

const findDistanceBetweenTwoChar = (str, char) => {
    // const firstIndex = str.indexOf(char);
    // const lastIndex = str.lastIndexOf(char);
    // if(firstIndex === -1 || firstIndex === lastIndex){
    //     return -1
    // }
    // const slicedStr = str.substring(firstIndex, lastIndex);
    // let noOfString = 0
    // for(let i=0; i<slicedStr.length;i++){
    //     if(slicedStr[i]!==char && slicedStr[i]!==' '){
    //         noOfString++
    //     }
    // }
    // return noOfString

    let fi;
    let li;
    let res=0

    for(let i=0; i<str.length; i++){
        if(str[i] === char){
            if(fi) {
                
            }else{
                fi=i
            }
        }
    }
    // console.log(fi, li);
    if(!fi || !li || fi===li){
        return -1
    }else{
        return li-(fi*2)
    }

}

console.log(findDistanceBetweenTwoChar('my name is granar', 'a'));
console.log(findDistanceBetweenTwoChar('quick brown fox jumps over the lazy dog', 'a'));