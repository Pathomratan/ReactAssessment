- วางโครงสร้างแยกส่วนประกอบต่างๆ ให้เป็นระเบียบ แบ่งเป็น components และ pages
  * components ใช้เก็บ UI ส่วนย่อยๆ เช่น Navbar.jsx
  * pages ใช้เก็บหน้าหลัก เช่น Home.jsx, Owner.jsx, และหน้า Login.jsx ที่ต้องการเพิ่ม
1. เริ่มต้น: การทำ Authentication (Login)
  เมื่อเปิดโปรแกรมขึ้นมา ครั้งแรกสุดโปรแกรมจะอยู่ที่หน้า Login.jsx

   * การรับค่า: ใช้ useState (ตัวแปร username) รับค่าจากช่อง Input ผ่านคำสั่ง onChange
   * การส่งค่า: เมื่อกดปุ่ม Login ฟังก์ชัน handleLogin จะทำงาน:
       * บันทึกชื่อผู้ใช้ลงใน Browser Memory ด้วยคำสั่ง localStorage.setItem('username', username)
       * เปลี่ยนหน้าไปยัง /home ด้วยคำสั่ง navigate('/home')

  ---

  2. การดึงข้อมูลจาก API (Data Fetching)
  เมื่อเข้ามาที่หน้า Home.jsx โปรแกรมจะทำการดึงข้อมูลจาก Server ทันที

   * คำสั่งที่ใช้: useEffect และ useCallback
   * การทำงาน: เมื่อหน้า Home ถูกโหลด useEffect จะเรียกฟังก์ชัน fetchEmployees
   * การรับค่าจาก API: ใช้คำสั่ง fetch(API_URL) เพื่อขอข้อมูลจาก Server (MockAPI) แล้วแปลงค่าที่ได้เป็น JSON ด้วย response.json()
   * การเก็บค่า: นำข้อมูลที่ได้มาเก็บไว้ใน State ด้วยคำสั่ง setEmployees(data)

  ---

  3. การแสดงผลข้อมูล (Rendering)
  โปรแกรมจะตรวจสอบว่าผู้ใช้เลือกโหมดไหน (User หรือ Admin) ผ่านตัวแปร sector

   * การส่งค่าไป Component ลูก: โปรแกรมจะส่งตัวแปร employees (ซึ่งมีข้อมูลจาก API) ไปยัง Component ย่อยผ่าน Props:
       * ส่งไปที่ <UserSection data={employees} /> สำหรับดูอย่างเดียว
       * ส่งไปที่ <AdminSection data={employees} ... /> สำหรับการจัดการข้อมูล

  ---

  4. การจัดการข้อมูล (CRUD Operations)
  ในหน้า Admin ผู้ใช้สามารถ เพิ่ม หรือ ลบ ข้อมูลได้

  การเพิ่มข้อมูล (Create):
   1. รับค่า: รับจากฟอร์มใน AdminSection เก็บไว้ใน State formData
   2. ส่งค่าไป API: เมื่อกด Save จะเรียกฟังก์ชัน addEmployee ซึ่งใช้ fetch(API_URL, { method: 'POST', ... }) เพื่อส่งข้อมูลใหม่ไปบันทึกบน Server
   3. Update: เมื่อ Server ตอบกลับมาว่าสำเร็จ จะเรียก fetchEmployees() อีกรอบเพื่อดึงข้อมูลล่าสุดมาโชว์

  การลบข้อมูล (Delete):
   1. รับค่า: รับค่า id ของพนักงานคนที่จะลบผ่านปุ่ม Delete
   2. ส่งค่าไป API: เรียกฟังก์ชัน deleteEmployee ซึ่งใช้ fetch(API_URL/id, { method: 'DELETE' }) เพื่อสั่งลบบน Server
   3. Update: เมื่อลบสำเร็จ จะทำการดึงข้อมูลใหม่ (Refresh) จาก API ทันที

  ---

  สรุปหลักการไหลของข้อมูล (Data Flow Summary)
   1. User Input (useState) → 2. Browser Storage (localStorage)
   2. API Server (fetch) → 3. Application State (setEmployees)
   3. State → 4. UI Display (Props ไปยัง UserSection/AdminSection)
   4. UI Action (Add/Delete) → 5. API Server (POST/DELETE) → 6. Refresh Data (GET)

  นี่คือวงจรการทำงานแบบ Full-stack Application ขนาดเล็กที่เชื่อมต่อข้อมูลระหว่างหน้าบ้าน (React) และหลังบ้าน (API)

  3 = Learned from AI-generated code, then coded myself
  AI generated example code or guidance, but I used that understanding to write or adapt the final code myself.and AI the main parts connect.
