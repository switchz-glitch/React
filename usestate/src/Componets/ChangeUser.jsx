// import React, { useState } from "react";

// const ChangeUser = () => {
// const [Data, setData] = useState({usename:
//     "test_user", role: "tester", photo:"https://i.pinimg.com/736x/f9/e8/63/f9e86328da98f5fce015c38fb279e479.jpg"
// });

// function Change(){
// if (Data.usename === "test_user") {
//         let new_obj = {...Data}
//     console.log(new_obj)
//     new_obj.usename = "Devloper_user"
//     new_obj.role = "Devloper";
//     new_obj.photo = "https://i.pinimg.com/736x/dd/75/9b/dd759b033209e991272b486fad93dfb7.jpg"

//     setData(new_obj)
    
// }else{
//        let new_obj = {...Data}
//     console.log(new_obj)
//     new_obj.usename = "test_user"
//     new_obj.role = "tester";
//     new_obj.photo = "https://i.pinimg.com/736x/f9/e8/63/f9e86328da98f5fce015c38fb279e479.jpg"
//     setData(new_obj);
// }

// }
//   return (
//     <>
//       <div className=" max-w-sm h-auto mx-auto not-visited:text-2xl px-6 py-4 text-center mt-10 bg-[#222] rounded-xl w-full font-bold">
//         <img src={Data.photo} className="w-36 h-36 object-cover rounded-full my-4 mx-auto " alt="" />
//         <h1 className="active:bg-orange-400 w-full bg-[#555] select-none mb-2 rounded-xl px-4 py-2">{Data.usename}</h1>
//         <h3 className="active:bg-orange-500 w-full bg-[#555] select-none mb-2 rounded-xl px-4 py-2">{Data.role}</h3>
//         <button className="px-4 py-2 w-full bg-orange-500 select-none active:bg-orange-500 rounded-xl hover:bg-orange-100 hover:scale-95 hover:text-orange-500 transition" onClick={Change}>Switch User</button>
//       </div>

//     </>
//   );
// };

// export default ChangeUser;


import { useState } from "react";

const ChangeUser = () => {
  const [Data, setData] = useState({
    username: "Jr. Developer Panda",
    role: "Developer",
    photo:
      "https://i.pinimg.com/736x/ee/df/0d/eedf0d7d5cb232a5b49a2bf58794cd0d.jpg",
    background: "bg-white",
  });

  function Change() {
    let o = { ...Data };

    o.username = "Sr. Panda Developer";
    o.photo =
      "https://i.pinimg.com/1200x/2b/81/f8/2b81f83e4d34fd91ed311bd51a7a20cb.jpg";
    o.background = "bg-green-200";
    setData(o);
  }

  return (
    <>
      <section className="flex items-center justify-center h-[100vh] select-none">
        <div
          className={`w-full h-auto max-w-sm p-4 rounded-4xl ${Data.background}`}
        >
          {/* photo */}
          <div className="relative flex justify-center">
            <img
              src={Data.photo}
              alt="photo"
              className="rounded-4xl object-cover"
            />
            <h1 className="text-xl font-bold  text-center absolute z-10 top-6 bg-white/30 rounded-full px-4 py-1">
              {Data.username}
            </h1>
          </div>

          {/* Content */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-x-2 text-black">
              <img
                src={Data.photo}
                alt="photo"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">@{Data.role} </p>
                <p className="text-gray-400">32m ago</p>
              </div>
            </div>
            <button
              className="bg-black py-2 px-6 rounded-xl active:bg-black/50 active:scale-95"
              onClick={Change}
            >
              Upgrade Developer
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ChangeUser;
