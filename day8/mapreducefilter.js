 const data=[
    {productid:1,productname:"laptop",price:45000},
    {productid:2,productname:"mobile",price:25000},
    {productid:3,productname:"tv",price:55000} ]

    const mapData=data.map((ele)=>ele.productname);
    console.log(mapData);
    const filterData=data.filter((ele)=>ele.price<80000);
    console.log(filterData);
    const reduceData=data.reduce((acc,ele)=>acc+ele.price,0);
    console.log(reduceData); 