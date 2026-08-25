export const dataURItoBlob = (dataURI: string) => {
    const byteString = window.atob(dataURI);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const int8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
        int8Array[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([int8Array], { type: 'application/pdf' });

    return blob;
}

export const formatNumberSigns = (value: string) => {
    const numericValue = value.replace(/[^\d.]/g, '');
    const [integerPart, decimalPart] = numericValue.split('.');
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    let formattedValue = formattedIntegerPart;
    if (decimalPart !== undefined) {
        if (decimalPart.length > 2) {
            formattedValue += '.' + decimalPart.slice(0,2)
        } else {
        formattedValue += '.' + decimalPart;

        }
    }

    return formattedValue;
};

export const formatNumber = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');

    return numericValue;
};

export const formatNumberDecimal = (value: string) => {
    let numericValue = value.replace(/[^\d.]/g, '');
    const parts = numericValue.split(/[.]/);

    if (parts.length > 2) {
        numericValue = parts[0] + '.' + parts.slice(1).join('');
    }

    return numericValue;
};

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

export const getTextByObjId = (objId: string, objConst: Object) => {
    const found = Object.values(objConst).find(item => item.ID === objId);
    return found ? found.TEXT : "";
}