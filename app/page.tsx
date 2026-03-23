import Image from "next/image";

export default function Home() {
  return (
    // เปลี่ยน bg-slate-950 (มืด) เป็น bg-slate-50 (สว่างสดใส)
    // เปลี่ยน text-white เป็น text-slate-900
    <main className="min-h-screen bg-slate-50 text-slate-900 p-8">
      
      {/* ส่วนหัวข้อ (Hero Section) พร้อมรูปโปรไฟล์ */}
      <header className="max-w-4xl mx-auto py-16 text-center flex flex-col items-center">
        {/* ปรับ Ring สีให้สดใสขึ้น */}
        <div className="relative w-32 h-32 mb-6 ring-4 ring-blue-400 rounded-full overflow-hidden shadow-xl">
          <Image 
            src="/s1.jpg" // อย่าลืมใส่รูปใน public/ นะครับ
            alt="Profile Picture"
            fill
            className="object-cover"
          />
        </div>
        
        {/* ปรับ Gradient ให้ดูสว่างและสดใสขึ้น */}
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-500 bg-clip-text text-transparent">
          สวัสดีครับ ผมชื่อ มนัสวี คิดอ่าน
        </h1>
        <p className="mt-5 text-slate-600 text-xl max-w-2xl font-light">
          นักศึกษาสาขาเทคโนโลยีสารสนเทศ ที่มีความหลงใหลในการพัฒนา <span className="font-medium text-blue-600">Web</span> และการประยุกต์ใช้ <span className="font-medium text-emerald-600">AI</span>
        </p>
      </header>

      {/* ส่วนทักษะ (Skills) - ปรับรูปแบบให้ดูคลีนขึ้น */}
      <section className="max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-semibold border-b-2 border-slate-200 pb-2 mb-6 text-slate-800">ทักษะเด่น</h2>
        <div className="flex flex-wrap gap-3">
          {["Next.js", "Tailwind CSS", "Python (YOLO)", "SQL Server", "C# (WinForms)", "Network Admin"].map((skill) => (
            <span key={skill} className="px-5 py-2.5 bg-white text-slate-700 rounded-full text-sm font-medium border border-slate-200 shadow-sm hover:border-blue-300 hover:text-blue-600 transition-all cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* ส่วนประกาศนียบัตร (Certificates) - ใช้การ์ดสีขาวพื้นหลังอ่อน */}
      <section className="max-w-4xl mx-auto mt-20">
        <h2 className="text-2xl font-semibold border-b-2 border-slate-200 pb-2 mb-8 text-slate-800">ประกาศนียบัตร & ความสำเร็จ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* ใบที่ 1 */}
          <div className="group overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="relative h-52 w-full overflow-hidden">
              <Image 
                src="/s2.png" // ใส่รูปใบประกาศใบที่ 1
                alt="Certificate 1"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-2">คณะวิทยาศาสตร์และเทคโนโลยีการเกษตร</span>
              <p className="font-bold text-lg text-slate-800 group-hover:text-blue-600 transition-colors">พลิกไอเดียธุรกิจ เส้นทางผู้ประกอบการยุคดิจิทัล</p>
              <p className="text-sm text-slate-500 mt-1.5">20 สิงหาคม 2568</p>
            </div>
          </div>

          {/* ใบที่ 2 */}
          <div className="group overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="relative h-52 w-full overflow-hidden">
              <Image 
                src="/cert2.jpg" // ใส่รูปใบประกาศใบที่ 2
                alt="Certificate 2"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-semibold rounded-full mb-2">-----</span>
              <p className="font-bold text-lg text-slate-800 group-hover:text-emerald-600 transition-colors">รอคิดตามผลงาน</p>
              <p className="text-sm text-slate-500 mt-1.5">-----</p>
            </div>
          </div>
        </div>
      </section>

      {/* ส่วนผลงาน (Projects) - ใช้การ์ดขาวขอบสี */}
      <section className="max-w-4xl mx-auto mt-24 mb-16">
        <h2 className="text-2xl font-semibold border-b-2 border-slate-200 pb-2 mb-8 text-slate-800">ผลงานที่ภาคภูมิใจ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-7 bg-white border-l-4 border-blue-500 rounded-xl shadow-md hover:shadow-lg transition-all">
            <h3 className="text-xl font-bold text-slate-800">AI Waste Detection</h3>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              พัฒนาระบบตรวจจับและแยกขยะอัจฉริยะโดยใช้ Model YOLOv8 เชื่อมต่อกับ React Frontend ผ่าน FastAPI แสดงผลแบบ Real-time
            </p>
            <div className="mt-4 flex gap-2">
              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">Python</span>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">Next.js</span>
            </div>
          </div>

          <div className="p-7 bg-white border-l-4 border-emerald-500 rounded-xl shadow-md hover:shadow-lg transition-all">
            <h3 className="text-xl font-bold text-slate-800">Network Education Site</h3>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              เว็บไซต์สื่อการสอนวิชา Network Administration รวม 7 บทเรียน พร้อม Simulation Labs จาก Cisco Packet Tracer
            </p>
            <div className="mt-4 flex gap-2">
              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">HTML/CSS</span>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">Cisco</span>
            </div>
          </div>

        </div>
      </section>

      {/* Footer พื้นหลังขาว */}
      <footer className="max-w-4xl mx-auto border-t border-slate-200 pt-8 text-center text-slate-500">
        <p>&copy; 2026 Manatwee Kidarn. All rights reserved.</p>
        <p className="text-xs mt-1">Built with Next.js & Tailwind CSS</p>
      </footer>

    </main>
  );
}