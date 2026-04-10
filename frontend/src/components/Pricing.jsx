import React from 'react'
import { Check } from 'lucide-react'
import {Link} from 'react-router-dom'

const Pricing = () => {
  const pricing = [
    {
      imgUrl : "/pricing.jpg",
      title: "QUARTERLY",
      price: 18000,
      length:3
    },
    {
      imgUrl : "/pricing.jpg",
      title: "HALF_YEARLY",
      price: 34000,
      length:6
    },
    {
      imgUrl : "/pricing.jpg",
      title: "YEARLY",
      price: 67000,
      length:12
    },
  ]
  return (
    <section className='pricing'>
      <h1>ELITE EDGE FITNESS PLANS</h1>
      <div className="wrapper">
        {
          pricing.map(el=>{
            return(
              <div className="card" key={el.title}>
                <img src={el.imgUrl} alt="" />
                 <div className="title">
                  <h1>{el.title}</h1>
                  <h1>PACKAGE</h1>
                  <h3>Rs {el.price}</h3>
                  <p>For {el.length} Months</p>
                 </div>
                 <div className="description">
                  <p>
                    <Check/> Equipment
                  </p>
                   <p>
                    <Check/> All Day Free Training
                  </p>
                   <p>
                    <Check/> Free Restroom
                  </p>
                   <p>
                    <Check/> 24/7 Skilled Support
                  </p>
                   <p>
                    <Check/> 20 Days Freezing Option
                  </p>
                   <Link to={"/"}>Join Now</Link>
                 </div>
              </div>
            )
          })
        }
      </div>
    </section>
  )
}

export default Pricing