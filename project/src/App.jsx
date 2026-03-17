  import React from 'react'
  import Card from './Componets/Card'
  import ProductCard from './Componets/ProductCard';
import ShoeProductCard from './Componets/ShoeProductCard';
import  IceCream  from './Componets/IceCream';


  const App = () => {
const shoeData = [
  {
    "id": 1,
    "photo": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000",
    "asset_name": "Crimson Air 1",
    "sector": "Performance / Running",
    "tags": ["Lightweight", "Breathable"],
    "output": "Size 7-12", // Replaces 'Output'
    "pressure": "Grip V2", // Replaces 'Pressure'
    "price_change": "New", // Replaces '% change'
    "price": 149.99
  },
  {
    "id": 2,
    "photo": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000",
    "asset_name": "Neon Volt",
    "sector": "Training / Gym",
    "tags": ["React Foam", "Stability"],
    "output": "Size 6-13",
    "pressure": "Pro-Lock",
    "price_change": "Sale",
    "price": 125.00
  }
];


  //       const data = [


  //   {
  //     "photo": "https://i.pinimg.com/736x/43/d3/09/43d309d0c66fd9fd1e9fb2baa18b8708.jpg",
  //     "juice_name": "Kiwi Juice",
  //     "ingredients": ["Kiwi", "Milk", "Ice"],
  //     "price": 12
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/736x/ae/26/44/ae2644aae725fda52fc93d4d1351ebc3.jpg",
  //     "juice_name": "Orange Juice",
  //     "ingredients": ["Orange", "Ice", "Sugar"],
  //     "price": 10
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/1200x/8b/e9/87/8be9874ab94e7ffb3d97367382cd687f.jpg",
  //     "juice_name": "Strawberry Juice",
  //     "ingredients": ["Strawberry", "Milk", "Honey"],
  //     "price": 14
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/736x/3a/2d/64/3a2d648b2afd69b7939e1fe5653bd0ee.jpg",
  //     "juice_name": "Mango Juice",
  //     "ingredients": ["Mango", "Ice", "Sugar"],
  //     "price": 11
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/1200x/af/e3/78/afe378727130a4df11d421561d03aa86.jpg",
  //     "juice_name": "Pineapple Juice",
  //     "ingredients": ["Pineapple", "Ice", "Mint"],
  //     "price": 13
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/1200x/e0/e4/b2/e0e4b240136422c9f0771f6f62abd2fc.jpg",
  //     "juice_name": "Watermelon Juice",
  //     "ingredients": ["Watermelon", "Ice", "Mint"],
  //     "price": 9
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/1200x/68/21/96/682196eabce95c2292e600b2f2fbcbc6.jpg",
  //     "juice_name": "Apple Juice",
  //     "ingredients": ["Apple", "Ice", "Honey"],
  //     "price": 10
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/736x/f3/ad/f9/f3adf983bf318348acc7480010ba4f40.jpg",
  //     "juice_name": "Banana Shake",
  //     "ingredients": ["Banana", "Milk", "Honey"],
  //     "price": 12
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/736x/45/58/4f/45584fc3f3753fc8c74dbb4fc66452e7.jpg",
  //     "juice_name": "Avocado Smoothie",
  //     "ingredients": ["Avocado", "Milk", "Honey"],
  //     "price": 15
  //   },
  //   {
  //     "photo": "https://i.pinimg.com/1200x/40/23/39/402339b7da35eb9446b3bfff0bdcc8b8.jpg",
  //     "juice_name": "Mixed Fruit Juice",
  //     "ingredients": ["Apple", "Mango", "Orange"],
  //     "price": 16
  //   }
  // ];


  // const oilData = [
  //   {
  //     "id": 1,
  //     "photo": "https://images.unsplash.com/photo-1516000100996-5883074d4756?q=80&w=1000",
  //     "asset_name": "Brent Crude",
  //     "sector": "Energy / Offshore",
  //     "tags": ["Low Sulfur", "North Sea"],
  //     "output": "12.4k BBL",
  //     "pressure": "2,450 PSI",
  //     "price_change": "+2.4%",
  //     "price": 84.50
  //   },
  //   {
  //     "id": 2,
  //     "photo": "https://images.unsplash.com/photo-1544144433-d50aff500b91?q=80&w=1000",
  //     "asset_name": "WTI Light Sweet",
  //     "sector": "Energy / Permian",
  //     "tags": ["Domestic", "Tier 1"],
  //     "output": "45.2k BBL",
  //     "pressure": "1,820 PSI",
  //     "price_change": "-0.8%",
  //     "price": 79.15
  //   },
  //   {
  //     "id": 3,
  //     "photo": "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?q=80&w=1000",
  //     "asset_name": "Saudi Light",
  //     "sector": "Energy / Ghawar",
  //     "tags": ["Onshore", "Export"],
  //     "output": "98.1k BBL",
  //     "pressure": "3,100 PSI",
  //     "price_change": "+1.1%",
  //     "price": 86.20
  //   },
  //   {
  //     "id": 4,
  //     "photo": "https://images.unsplash.com/photo-1503114591636-93335e23637e?q=80&w=1000",
  //     "asset_name": "Natural Gas",
  //     "sector": "Utilities / LNG",
  //     "tags": ["Cooled", "Pipeline"],
  //     "output": "8.5m CFT",
  //     "pressure": "950 PSI",
  //     "price_change": "+4.7%",
  //     "price": 2.85
  //   },
  //   {
  //     "id": 5,
  //     "photo": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000",
  //     "asset_name": "Bitumen Heavy",
  //     "sector": "Refinery / Asphalt",
  //     "tags": ["Viscous", "Tier 3"],
  //     "output": "3.2k BBL",
  //     "pressure": "4,200 PSI",
  //     "price_change": "0.0%",
  //     "price": 62.40
  //   },
  //   {
  //     "id": 6,
  //     "photo": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000",
  //     "asset_name": "Ethane Gas",
  //     "sector": "Petrochem / Ethylene",
  //     "tags": ["Polymer", "Raw"],
  //     "output": "15.9k BBL",
  //     "pressure": "1,200 PSI",
  //     "price_change": "-2.1%",
  //     "price": 34.90
  //   },
  //   {
  //     "id": 7,
  //     "photo": "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=1000",
  //     "asset_name": "Shale Oil",
  //     "sector": "Energy / Bakken",
  //     "tags": ["Fracking", "Tight"],
  //     "output": "22.7k BBL",
  //     "pressure": "5,500 PSI",
  //     "price_change": "+0.5%",
  //     "price": 71.05
  //   },
  //   {
  //     "id": 8,
  //     "photo": "https://images.unsplash.com/photo-1574689049868-e94ed5301745?q=80&w=1000",
  //     "asset_name": "Marine Fuel",
  //     "sector": "Refinery / Bunker",
  //     "tags": ["High Visc", "IM02020"],
  //     "output": "7.1k BBL",
  //     "pressure": "350 PSI",
  //     "price_change": "+1.9%",
  //     "price": 545.00
  //   },
  //   {
  //     "id": 9,
  //     "photo": "https://images.unsplash.com/photo-1454165833222-d1d7d73ca23c?q=80&w=1000",
  //     "asset_name": "Dubai Sour",
  //     "sector": "Energy / Middle East",
  //     "tags": ["Sulfur+", "Benchmark"],
  //     "output": "64.0k BBL",
  //     "pressure": "2,150 PSI",
  //     "price_change": "+0.2%",
  //     "price": 82.30
  //   },
  //   {
  //     "id": 10,
  //     "photo": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000",
  //     "asset_name": "Jet Fuel A-1",
  //     "sector": "Aviation / Refined",
  //     "tags": ["Kerosene", "Filtered"],
  //     "output": "11.2k BBL",
  //     "pressure": "85 PSI",
  //     "price_change": "+3.2%",
  //     "price": 102.45
  //   }
  // ];
    return (
      <>
      {/* <div className='flex flex-wrap gap-6 px-8 py-4 justify-center items-center'>
      
      {data.map(function  (juice) {
      return <Card data = {juice}/>;
      })}
      </div>
      */}

      {/* <div className="flex flex-wrap gap-8 justify-center items-center">
{oilData.map((oil) => (
            <ProductCard key={oil.id} data={oil} />
          ))} </div> */}


    <div className="flex flex-wrap gap-8 justify-center items-center">
{shoeData.map((shoe) => (
            <ShoeProductCard key={shoe.id} data={shoe} />
          ))} </div>
<IceCream/>
      </>
     

    )
  }

  export default App
