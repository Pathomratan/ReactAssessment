import myImage from "../assets/Images/Me.jpg";
 import backgroundImg from "../assets/Images/background.jpg";

const Owner = () => {
  return (
    <div className="bg-[#66a4c3] min-h-screen py-12.5 px-5 text-center">
      <img src={backgroundImg} alt="background" />
      <h1 className="text-4xl font-bold mb-10 text-green-600">
        21. Pathomrat Anu. (max) - JSD12
      </h1>

      <div className="w-75 h-75 border-2 border-black mx-auto flex justify-center items-center bg-[#ccc] relative overflow-hidden">
        <img
          src={myImage}
          alt="Owner"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-10 max-w-200 mx-auto text-center">
        <h3 className="font-bold text-xl mb-3.75 text-black">Mindset :</h3>
        <p className="leading-relaxed text-lg text-amber-900">
          😆SUCCESS IS NOT FINAL, <br></br>
          🥲FAILURE IS NOT FATAL. <br></br>
          IT IS THE COURAGE TO CONTINUE<br></br>
          THAT COUNTS WINSTON CHURCHILL<br></br> 
          ความสําเร็จ ไม่ใช่สิ่งสุดท้าย <br></br>
          ความล้มเหลว ก็ไม่ใช่สิ่งที่ร้ายแรง <br></br>
          ความกล้าที่จะเดินหน้าต่อไป คือสิ่งที่สำคัญ✌🏼✌🏼
        </p>
      </div>
    </div>
  );
};

export default Owner;
