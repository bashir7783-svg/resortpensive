import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(
      `✅ Booking Confirmed!\nThank you ${form.name}. A confirmation SMS has been sent to ${form.phone}.`
    );
    setForm({ name: "", phone: "", date: "", guests: "" });
  };

  return (
    <div className="font-sans text-gray-900 bg-gradient-to-br from-emerald-50 via-sky-50 to-rose-50">

      {/* ================= HERO ================= */}
      <section
        className="h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1662397271814-f637e9e01cd6?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0')"
        }}
      >
        <div className="px-8 py-6 rounded-2xl text-center 
                        backdrop-blur-xl 
                        bg-white/10 
                        border border-white/20 
                        shadow-[0_25px_60px_rgba(0,0,0,0.35)]
                        max-w-md">
          <h1 className="text-4xl font-extrabold drop-shadow-lg mb-3 text-pink-400">
            The Pensive Tone Resort
          </h1>

          <p
            className="text-sm mb-6 tracking-widest uppercase font-bold
                       bg-gradient-to-r
                       from-pink-400 via-rose-400 via-purple-400 via-indigo-400 via-blue-400 via-cyan-400 via-teal-400 via-emerald-400 to-yellow-400
                       bg-clip-text text-transparent"
          >
            WHERE SILENCE MEETS LUXURY
          </p>

          <button className="bg-gradient-to-r from-green-500 to-emerald-600
                             hover:scale-105 transition-all
                             px-10 py-3 rounded-full
                             text-lg font-bold text-white shadow-xl">
            Book Your Stay
          </button>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-10 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-emerald-500">
          Resort Visit Details
        </h2>
        <p className="text-gray-700 mb-8 leading-relaxed text-justify">
          In today’s fast-paced world, elegance and sophistication are no longer limited to luxury brands or elite spaces; they are essential to exceptional experiences. A harmonious blend of aesthetics and functionality elevates comfort, trust, and inspiration. From the serene charm of a modern resort immersed in nature to the precise elegance of a thoughtfully designed interface, attention to detail distinguishes the extraordinary from the ordinary. 

          Every element—color palettes, typography, layout, and imagery—contributes to perceived quality. Transparent overlays evoke calm, while curated textual content complements visual cues for a cohesive, inviting experience. Prioritizing beauty and functionality ensures every interaction leaves a lasting impression, fostering admiration and loyalty.
        </p>
      </section>

      {/* ================= PREMIUM GALLERY ================= */}
      <section className="py-20 px-8">
        <h2 className="text-5xl font-bold text-center mb-14 text-indigo-700">
          Signature Experiences
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {[
            { img: "https://pix10.agoda.net/hotelImages/4592251/-1/806669d935c86e1cef12cefb8cf368fd.jpg", title: "Luxury Lake Villas", color: "from-emerald-400 to-teal-500" },
            { img: "https://images.unsplash.com/photo-1661788404404-18a722c08e15?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0", title: "Infinity Pool Escape", color: "from-sky-400 to-blue-500" },
            { img: "https://r1imghtlak.mmtcdn.com/e9e31120286611ee9aaa0a58a9feac02.jpg", title: "Mountain View Suites", color: "from-indigo-400 to-purple-500" },
            { img: "https://media.istockphoto.com/id/1415862623/photo/outdoor-adventures-in-norway-hammock-relax-in-nature.jpg?s=2048x2048&w=is&k=20&c=hOfoQzfgHa2ZZNtspv-XSo7GwmfaZu7XqhmQd1gIjOU=", title: "Private Nature Walks", color: "from-green-400 to-lime-500" },
            { img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb", title: "Wellness & Spa", color: "from-rose-400 to-pink-500" },
            { img: "https://images.unsplash.com/photo-1496412705862-e0088f16f791", title: "Organic Dining Experience", color: "from-yellow-400 to-orange-500" }
          ].map((item, index) => (
            <div key={index} className={`rounded-3xl p-1 bg-gradient-to-br ${item.color} shadow-2xl hover:scale-105 transition-all duration-500`}>
              <div className="bg-white rounded-3xl overflow-hidden">
                <img src={item.img} alt={item.title} className="h-64 w-full object-cover" />
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-800">{item.title}</h3>
                  <p className="mt-2 text-gray-600">Premium comfort designed with elegance and nature in mind.</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= BOOKING FORM ================= */}
      <section className="py-20 px-8 bg-gradient-to-r from-emerald-100 to-sky-100">
        <h2 className="text-5xl font-bold text-center mb-12 text-green-800">
          Online Booking
        </h2>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-white/20">
          <input className="w-full p-4 mb-5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 outline-none transition" type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
          <input className="w-full p-4 mb-5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 outline-none transition" type="tel" name="phone" placeholder="Mobile Number" value={form.phone} onChange={handleChange} required />
          <input className="w-full p-4 mb-5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 outline-none transition" type="date" name="date" value={form.date} onChange={handleChange} required />
          <input className="w-full p-4 mb-6 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 outline-none transition" type="number" name="guests" placeholder="Number of Guests" value={form.guests} onChange={handleChange} required />

          <button className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:scale-105 transition-all text-white py-4 rounded-xl text-xl font-bold shadow-lg">
            Confirm Booking
          </button>
        </form>

        {success && (
          <p className="text-center mt-8 text-green-700 font-bold whitespace-pre-line text-lg">{success}</p>
        )}
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black text-white text-center py-8">
        <p className="text-lg">© 2025 The Pensive Tone Resort</p>
        <p className="text-1xl font-semibold text-yellow-300 drop-shadow-md">
          Elegance and innovative excellence by Programmer Md. Bashir Ahamed
        </p>
      </footer>
    </div>
  );
}

export default App;
