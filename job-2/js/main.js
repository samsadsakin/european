// Content for each page (you can move this to separate files later)
const pages = {
  home: `
  <section id="home" class="active">

    <!-- home-header -->
    <div class="w-full bg-gradient-to-r from-green-700 via-green-600 to-red-600 text-white py-16 px-6 rounded-xl shadow-lg text-center">
    <h1 class="text-4xl md:text-5xl font-extrabold mb-4">
        🇧🇩 The Liberation War of Bangladesh (1971)
    </h1>

    <p class="text-lg md:text-xl font-medium text-yellow-200 mb-6">
        Honoring the Courage, Sacrifice, and Victory of Our Freedom Fighters
    </p>

    <p class="max-w-4xl mx-auto text-base md:text-lg leading-8 text-gray-100">
        The Liberation War of Bangladesh in 1971 was a historic struggle for independence,
        where millions of brave people fought with unwavering determination to establish
        a free and sovereign nation. Their sacrifices, resilience, and patriotism remain
        a timeless source of inspiration for every generation, reminding us of the true
        value of freedom, unity, and national pride.
    </p>
    </div>

    <!-- Content Sections with Image + Text -->
    <div class="max-w-7xl mx-auto px-6 py-20 space-y-24">

      <!-- Section 1: Left Image, Right Text -->
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img src="/images/man.jpg" 
               alt="Mukti Bahini" 
               class="rounded-2xl shadow-xl w-full">
        </div>
        <div>
          <h3 class="text-3xl font-bold text-green-800 mb-6">The Brave Freedom Fighters</h3>
          <p class="text-lg text-gray-700 leading-relaxed">
            The Mukti Bahini, our valiant freedom fighters, fought bravely against the Pakistani army. 
            Their courage and sacrifice gave birth to a new nation - Bangladesh.
          </p>
          <button onclick="document.querySelector('[data-page=photographs]').click()" 
                  class="mt-6 text-green-700 font-semibold hover:underline">
            See more photos →
          </button>
        </div>
      </div>

      <!-- Section 2: Right Image, Left Text -->
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="md:order-2">
          <img src="/images/operation searchlight.jpg" 
               alt="Liberation War" 
               class="rounded-2xl shadow-xl w-full">
        </div>
        <div class="md:order-1">
          <h3 class="text-3xl font-bold text-green-800 mb-6">Operation Searchlight</h3>
          <p class="text-lg text-gray-700 leading-relaxed">
            On the night of 25 March 1971, the Pakistani army launched a brutal crackdown. 
            This night marked the beginning of the genocide and our fight for freedom.
          </p>
        </div>
      </div>

      <!-- Section 3: Left Image, Right Text -->
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img src="/images/libarationWar.jpg" 
               alt="Bangabandhu" 
               class="rounded-2xl shadow-xl w-full">
        </div>
        <div>
          <h3 class="text-3xl font-bold text-green-800 mb-6">Bangabandhu Sheikh Mujibur Rahman</h3>
          <p class="text-lg text-gray-700 leading-relaxed">
            The Father of the Nation delivered his historic speech on 7 March 1971 that inspired millions 
            to join the liberation struggle.
          </p>
        </div>
      </div>

    </div>

  </section>
`,
  documents: `
  <section id="documents" class="active">
    <div class="max-w-7xl mx-auto px-6 py-16">
      <h2 class="text-4xl font-bold text-center mb-4 text-green-800">Historical Documents</h2>
      <p class="text-center text-gray-600 mb-12">Official records, declarations, treaties &amp; important papers from 1971</p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        <!-- Document Card 1 -->
        <div class="bg-white rounded-2xl shadow hover:shadow-xl transition p-6">
          <div class="flex justify-between items-start mb-4">
            <span class="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Declaration</span>
            <span class="text-xs text-gray-500">7 March 1971</span>
          </div>
          <h3 class="text-xl font-bold mb-3">Historic 7th March Speech by Bangabandhu Sheikh Mujibur Rahman</h3>
          <p class="text-gray-600 text-sm mb-4 line-clamp-3">
            The most important speech in Bangladesh history that inspired the nation to prepare for independence.
          </p>
          <div class="text-xs text-gray-500 space-y-1">
            <p><strong>Type:</strong> Speech / Declaration</p>
            <p><strong>Source:</strong> Radio Bangladesh / Public Meeting, Dhaka</p>
            <p><strong>Published:</strong> 7 March 1971</p>
          </div>
          <button class="mt-6 text-green-600 hover:text-green-700 font-medium text-sm">
            View / Download PDF →
          </button>
        </div>

        <!-- Document Card 2 -->
        <div class="bg-white rounded-2xl shadow hover:shadow-xl transition p-6">
          <div class="flex justify-between items-start mb-4">
            <span class="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">Instrument</span>
            <span class="text-xs text-gray-500">16 Dec 1971</span>
          </div>
          <h3 class="text-xl font-bold mb-3">Instrument of Surrender</h3>
          <p class="text-gray-600 text-sm mb-4 line-clamp-3">
            Pakistani forces formally surrendered to the joint command of Indian and Bangladeshi forces in Dhaka.
          </p>
          <div class="text-xs text-gray-500 space-y-1">
            <p><strong>Type:</strong> Military Treaty</p>
            <p><strong>Source:</strong> Bangladesh-India Joint Command</p>
            <p><strong>Published:</strong> 16 December 1971</p>
          </div>
          <button class="mt-6 text-green-600 hover:text-green-700 font-medium text-sm">
            View / Download PDF →
          </button>
        </div>

        <!-- Document Card 3 -->
        <div class="bg-white rounded-2xl shadow hover:shadow-xl transition p-6">
          <div class="flex justify-between items-start mb-4">
            <span class="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">Proclamation</span>
            <span class="text-xs text-gray-500">10 April 1971</span>
          </div>
          <h3 class="text-xl font-bold mb-3">Proclamation of Independence</h3>
          <p class="text-gray-600 text-sm mb-4 line-clamp-3">
            Sheikh Mujibur Rahman declared Bangladesh independent through a telegram before his arrest.
          </p>
          <div class="text-xs text-gray-500 space-y-1">
            <p><strong>Type:</strong> Official Proclamation</p>
            <p><strong>Source:</strong> Government of Bangladesh in Exile</p>
            <p><strong>Published:</strong> 10 April 1971</p>
          </div>
          <button class="mt-6 text-green-600 hover:text-green-700 font-medium text-sm">
            View / Download PDF →
          </button>
        </div>

      </div>

      <p class="text-center text-sm text-gray-500 mt-16">
        More documents will be added soon. Contributions are welcome.
      </p>
    </div>
  </section>
`,

  interviews: `
  <section id="interviews" class="active">
    <div class="max-w-7xl mx-auto px-6 py-16">

      <h2 class="text-4xl font-bold text-center mb-4 text-green-800">Oral Histories & Interviews</h2>
      <p class="text-center text-gray-600 mb-16">Voices of Courage — Real stories from 1971</p>

      <!-- Section 1: Affected People -->
      <div class="mb-20">
        <h3 class="text-3xl font-bold text-green-700 mb-8 flex items-center gap-3">
          <span>Affected People & Survivors</span>
        </h3>
        
        <div class="grid md:grid-cols-2 gap-8">
          <div class="bg-white p-6 rounded-2xl shadow">
            <h4 class="font-semibold text-lg mb-2">Mrs. Rahima Begum</h4>
            <p class="text-gray-600 text-sm mb-3">Age 78 • Dhaka</p>
            <p class="text-gray-700">
              "I lost my husband and two brothers during the genocide in March 1971. 
              I hid in the village with my children for months..."
            </p>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow">
            <h4 class="font-semibold text-lg mb-2">Mr. Abdul Karim</h4>
            <p class="text-gray-600 text-sm mb-3">Age 82 • Chittagong</p>
            <p class="text-gray-700">
              "I was a student when the war started. I joined Mukti Bahini and fought in the Sylhet sector..."
            </p>
          </div>
        </div>
         <div class="grid md:grid-cols-2 gap-8">
          <div class="bg-white p-6 rounded-2xl shadow">
            <h4 class="font-semibold text-lg mb-2">Mrs. Rahima Begum</h4>
            <p class="text-gray-600 text-sm mb-3">Age 78 • Dhaka</p>
            <p class="text-gray-700">
              "I lost my husband and two brothers during the genocide in March 1971. 
              I hid in the village with my children for months..."
            </p>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow">
            <h4 class="font-semibold text-lg mb-2">Mr. Abdul Karim</h4>
            <p class="text-gray-600 text-sm mb-3">Age 82 • Chittagong</p>
            <p class="text-gray-700">
              "I was a student when the war started. I joined Mukti Bahini and fought in the Sylhet sector..."
            </p>
          </div>
        </div>
        
      </div>

      <!-- Section 2: Biographical Details of Interviewees -->
      <div>
        <h3 class="text-3xl font-bold text-green-700 mb-8">Biographical Details of Interviewees</h3>
        
        <div class="space-y-12">

          <div class="grid md:grid-cols-12 gap-8 items-center border-b pb-12">
            <div class="md:col-span-4">
              <img src="/images/aftab.jpg" 
                   alt="Freedom Fighter" 
                   class="rounded-2xl w-full shadow">
            </div>
            <div class="md:col-span-8">
              <h4 class="text-2xl font-bold">Bir Protik Captain Aftab Uddin Ahmed</h4>
              <p class="text-green-600 font-medium">Freedom Fighter • Sector 2</p>
              <ul class="mt-4 space-y-2 text-gray-700">
                <li><strong>Birth:</strong> 1948, Comilla</li>
                <li><strong>Role:</strong> Commander of Mukti Bahini guerrilla unit</li>
                <li><strong>Award:</strong> Bir Protik (Gallantry Award)</li>
                <li><strong>Interview Date:</strong> 12 March 2022</li>
              </ul>
              <p class="mt-4 text-gray-600">
                Captain Aftab led several successful operations against Pakistani forces in the border areas.
              </p>
            </div>
          </div>

          <div class="grid md:grid-cols-12 gap-8 items-center">
            <div class="md:col-span-4">
              <img src="/images/sufiya.jpg" 
                   alt="War Survivor" 
                   class="rounded-2xl w-full shadow">
            </div>
            <div class="md:col-span-8">
              <h4 class="text-2xl font-bold">Mrs. Sufia Khatun</h4>
              <p class="text-green-600 font-medium">War Survivor & Witness</p>
              <ul class="mt-4 space-y-2 text-gray-700">
                <li><strong>Birth:</strong> 1955, Jessore</li>
                <li><strong>Experience:</strong> Lost family members during Operation Searchlight</li>
                <li><strong>Contribution:</strong> Helped freedom fighters by providing shelter and food</li>
                <li><strong>Interview Date:</strong> 05 November 2023</li>
              </ul>
              <p class="mt-4 text-gray-600">
                Her emotional testimony gives us deep insight into the suffering of Bengali women during the war.
              </p>
            </div>
          </div>
          

        </div>
         <div class="space-y-12">

          <div class="grid md:grid-cols-12 gap-8 items-center border-b pb-12">
            <div class="md:col-span-4">
              <img src="/images/aftab.jpg" 
                   alt="Freedom Fighter" 
                   class="rounded-2xl w-full shadow">
            </div>
            <div class="md:col-span-8">
              <h4 class="text-2xl font-bold">Bir Protik Captain Aftab Uddin Ahmed</h4>
              <p class="text-green-600 font-medium">Freedom Fighter • Sector 2</p>
              <ul class="mt-4 space-y-2 text-gray-700">
                <li><strong>Birth:</strong> 1948, Comilla</li>
                <li><strong>Role:</strong> Commander of Mukti Bahini guerrilla unit</li>
                <li><strong>Award:</strong> Bir Protik (Gallantry Award)</li>
                <li><strong>Interview Date:</strong> 12 March 2022</li>
              </ul>
              <p class="mt-4 text-gray-600">
                Captain Aftab led several successful operations against Pakistani forces in the border areas.
              </p>
            </div>
          </div>

          <div class="grid md:grid-cols-12 gap-8 items-center">
            <div class="md:col-span-4">
              <img src="/images/sufiya.jpg" 
                   alt="War Survivor" 
                   class="rounded-2xl w-full shadow">
            </div>
            <div class="md:col-span-8">
              <h4 class="text-2xl font-bold">Mrs. Sufia Khatun</h4>
              <p class="text-green-600 font-medium">War Survivor & Witness</p>
              <ul class="mt-4 space-y-2 text-gray-700">
                <li><strong>Birth:</strong> 1955, Jessore</li>
                <li><strong>Experience:</strong> Lost family members during Operation Searchlight</li>
                <li><strong>Contribution:</strong> Helped freedom fighters by providing shelter and food</li>
                <li><strong>Interview Date:</strong> 05 November 2023</li>
              </ul>
              <p class="mt-4 text-gray-600">
                Her emotional testimony gives us deep insight into the suffering of Bengali women during the war.
              </p>
            </div>
          </div>
          

        </div>
      </div>

    </div>
  </section>
`,

  photographs: `
  <section id="photographs" class="active">
    <div class="max-w-7xl mx-auto px-6 py-16">
      <h2 class="text-4xl font-bold text-center mb-4 text-green-800">Photographs from 1971</h2>
      <p class="text-center text-gray-600 mb-12">.....</p>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        <!--  1 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w1.jpg" 
                 alt="Mukti Bahini Fighters"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Mukti_Bahini_Fighters_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Mukti Bahini Freedom Fighters<br>
            <span class="text-sm text-gray-500">Sylhet Sector, 1971</span>
          </p>
        </div>

        <!--  2 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w2.jpg" 
                 alt="Bangladesh Liberation"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Liberation_War_Scene_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Victory Celebration<br>
            <span class="text-sm text-gray-500">Dhaka, 16 December 1971</span>
          </p>
        </div>

        <!--  3 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w3.jpg" 
                 alt="Bangabandhu"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Bangabandhu_Sheikh_Mujib_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Bangabandhu Sheikh Mujibur Rahman<br>
            <span class="text-sm text-gray-500">Historic 7 March Speech</span>
          </p>
        </div>

        <!-- sec2 -->
        <!-- 4 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w4.jpg" 
                 alt="Mukti Bahini Fighters"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Mukti_Bahini_Fighters_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Mukti Bahini Freedom Fighters<br>
            <span class="text-sm text-gray-500">Sylhet Sector, 1971</span>
          </p>
        </div>
        <!--  1 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w1.jpg" 
                 alt="Mukti Bahini Fighters"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Mukti_Bahini_Fighters_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Mukti Bahini Freedom Fighters<br>
            <span class="text-sm text-gray-500">Sylhet Sector, 1971</span>
          </p>
        </div>

        <!--  2 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w2.jpg" 
                 alt="Bangladesh Liberation"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Liberation_War_Scene_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Victory Celebration<br>
            <span class="text-sm text-gray-500">Dhaka, 16 December 1971</span>
          </p>
        </div>

        <!--  3 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w3.jpg" 
                 alt="Bangabandhu"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Bangabandhu_Sheikh_Mujib_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Bangabandhu Sheikh Mujibur Rahman<br>
            <span class="text-sm text-gray-500">Historic 7 March Speech</span>
          </p>
        </div>

        <!-- sec2 -->
        <!-- 4 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w4.jpg" 
                 alt="Mukti Bahini Fighters"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Mukti_Bahini_Fighters_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Mukti Bahini Freedom Fighters<br>
            <span class="text-sm text-gray-500">Sylhet Sector, 1971</span>
          </p>
        </div>
        <!--  1 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w1.jpg" 
                 alt="Mukti Bahini Fighters"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Mukti_Bahini_Fighters_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Mukti Bahini Freedom Fighters<br>
            <span class="text-sm text-gray-500">Sylhet Sector, 1971</span>
          </p>
        </div>

        <!--  2 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w2.jpg" 
                 alt="Bangladesh Liberation"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Liberation_War_Scene_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Victory Celebration<br>
            <span class="text-sm text-gray-500">Dhaka, 16 December 1971</span>
          </p>
        </div>

        <!--  3 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w3.jpg" 
                 alt="Bangabandhu"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Bangabandhu_Sheikh_Mujib_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Bangabandhu Sheikh Mujibur Rahman<br>
            <span class="text-sm text-gray-500">Historic 7 March Speech</span>
          </p>
        </div>

        <!-- sec2 -->
        <!-- 4 -->
        <div class="group">
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/w4.jpg" 
                 alt="Mukti Bahini Fighters"
                 class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                 onclick="downloadImage(this.src, 'Mukti_Bahini_Fighters_1971.jpg')">
          </div>
          <p class="mt-4 text-center font-medium text-gray-700">
            Mukti Bahini Freedom Fighters<br>
            <span class="text-sm text-gray-500">Sylhet Sector, 1971</span>
          </p>
        </div>

      </div>
    </div>
  </section>
`,

  contact: `
  <section id="contact" class="active">
    <div class="max-w-2xl mx-auto px-6 py-20">
      <h2 class="text-4xl font-bold text-center mb-4 text-green-800">Contact Us</h2>
      <p class="text-center text-gray-600 mb-12">Share your memories, feedback, or documents with us</p>

      <form class="space-y-6 bg-white p-8 rounded-3xl shadow-lg">
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
            <input type="text" 
                   class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-green-500" 
                   placeholder="Enter your full name">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input type="email" 
                   class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-green-500" 
                   placeholder="your@email.com">
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Subject</label>
          <input type="text" 
                 class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-green-500" 
                 placeholder="e.g. Rare Photo / Personal Memory">
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
          <textarea rows="6" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-green-500" 
                    placeholder="Write your message here..."></textarea>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Upload File (Photo or Document)</label>
          <input type="file" 
                 class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-green-500">
        </div>

        <button type="button"
                class="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-4 rounded-2xl transition text-lg">
          Submit
        </button>
      </form>

      <p class="text-center text-sm text-gray-500 mt-8">
        Thank you for helping preserve our Liberation War history.
      </p>
    </div>
  </section>
`,
};

// Load content
function loadPage(page) {
  document.getElementById("main-content").innerHTML = pages[page];

  // Update active nav link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-page") === page);
  });
}

// Navigation Click Handler
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const page = link.getAttribute("data-page");
      loadPage(page);
    });
  });

  // Load home page by default
  loadPage("home");

  // Mobile Menu Button
  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    alert("Mobile menu coming soon! You can expand this later.");
  });
});
// Download image
function downloadImage(imageSrc, fileName) {
  const link = document.createElement("a");
  link.href = imageSrc;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
