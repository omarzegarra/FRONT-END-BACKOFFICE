export const formatObjToOptionsSelect = (constObjData: Object) => {

    let arrObjResult = [];

    Object.keys(constObjData).map((key) => {
        let objT = {
            label: constObjData[key].TEXT,
            value: constObjData[key].ID
        }

        arrObjResult.push(objT)
    })

    return arrObjResult
}
