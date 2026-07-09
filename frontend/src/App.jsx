import React,{useState,useEffect} from 'react'
import axios from "axios";

export default function App() 
{

  let [allData,setAllData] = useState([]);

  async function handleSubmit(e)
  {
    e.preventDefault();
  

    let data = {
      brand:e.target[0].value,
      name:e.target[1].value,
      image:e.target[2].value,
      price:e.target[3].value,
      qty:e.target[4].value
    }


    let res = await axios.post("Backend Ki Api",data);
    console.log(data);
  }

  useEffect(async()=>{
    let res = await axios.get("Backend ki Api");
    setAllData(res.data)
  },[])


  return (
    <div id = "Container">

     <main>
      <div id="Header">
        <h1>Inventory Management System By Django & React...</h1>
        <p>Complete CRUD Operation on Products</p>
      </div>

        <div id="Form">

          <form onSubmit={handleSubmit} >

            <div>
              <p>Enter The Brand Of Product: </p>
              <input type="text" placeholder='Type Here....' />
            </div>


            <div>
              <p>Enter The Name Of Product: </p>
              <input type="text" placeholder='Type Here....' />
            </div>


            <div>
              <p>Enter The Image Url Of Product: </p>
              <input type="url" placeholder='Type Here....' />
            </div>

            <div>
              <p>Enter The Price Of Product: </p>
              <input type="text" placeholder='Type Here....' />
            </div>

            <div>
              <p>Enter The Qty Of Product in Stock: </p>
              <input type="text" placeholder='Type Here....' />
            </div>

            <div>
              <button>Add Product</button>
            </div>

          </form>

        </div>

        <div id="DisplaySection">

          <table>

            <thead>
              <tr>
                <th>Brand</th>
                <th>Name</th>
                <th>Poster</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Update</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
                {
                  allData.map((e,i)=>(
                    <tr key = {i}>

                      <td>{e.brand}</td>
                      <td>{e.name}</td>
                      <td><img className='productPoster' src={e.image} alt="" /></td>
                      <td>{e.price}</td>
                      <td>{e.qty}</td>

                      <td><button className='actionButton1' >Update</button></td>
                      <td><button className='actionButton2' >Delete</button></td>

                    </tr>
                  ))
                }
            </tbody>


          </table>

        </div>

     </main>

    </div>
  )
}
