// ดึง Element ที่จำเป็นจาก HTML
const conditionSelect = document.getElementById('conditionSelect');
const instructionArea = document.getElementById('instructionArea');
const instructionTitle = document.getElementById('instructionTitle');
const instructionText = document.getElementById('instructionText');
const instructionImage = document.getElementById('instructionImage');

// สร้าง Object เก็บข้อมูลคำแนะนำสำหรับแต่ละอาการ
const instructionsData = {
    cut: {
        title: "🩹 บาดแผลเล็กน้อย (มีดบาด)",
        text: `\n1. ล้างมือให้สะอาดด้วยสบู่และน้ำ\n
\n2. ทำความสะอาดแผลด้วยน้ำสะอาดหรือน้ำเกลือ\n
\n3. ใช้ผ้าก๊อซหรือสำลีสะอาดกดที่แผลเบาๆ เพื่อห้ามเลือด\n
4. ทาเบตาดีนหรือยาฆ่าเชื้อที่แผล
5. ปิดแผลด้วยพลาสเตอร์ยาหรือผ้าก๊อซสะอาด`,
        image: 'https://vichaivej-nongkhaem.com/wp-content/uploads/2023/08/%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%90%E0%B8%A1%E0%B8%9E%E0%B8%A2%E0%B8%B2%E0%B8%9A%E0%B8%B2%E0%B8%A5%E0%B8%9A%E0%B8%B2%E0%B8%94%E0%B9%81%E0%B8%9C%E0%B8%A5-1024x1024.jpg' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    burn: {
        title: "🔥 แผลไฟไหม้/น้ำร้อนลวก (ระดับ 1)",
        text: `1. รีบแช่หรือรดน้ำเย็น/น้ำอุณหภูมิห้อง (ไม่ใช่น้ำแข็ง) บริเวณที่ถูกไฟไหม้/น้ำร้อนลวกนาน 10-20 นาที
2. ถอดเครื่องประดับหรือเสื้อผ้าที่รัดแน่นออกจากบริเวณนั้นอย่างระมัดระวัง
3. ใช้ผ้าสะอาดคลุมแผลไว้
4. **ห้ามเจาะตุ่มพอง!**
5. หากเป็นบริเวณกว้าง หรือแผลลึก ควรรีบไปพบแพทย์`,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHGQPTZwKTYHj2so59TfWgak8zGZL7nQ6zOrsUuc13I4c1n1Z2zumXMVJZ&s=10' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    fall: {
        title: "🤕 หกล้ม/เคล็ดขัดยอก",
        text: `หลักการ PRICE:
P (Protect): พักการใช้งานส่วนที่บาดเจ็บ
R (Rest): พักผ่อนให้เพียงพอ
I (Ice): ประคบเย็นบริเวณที่บาดเจ็บ 15-20 นาที ทุก 2-3 ชั่วโมง
C (Compression): ใช้ผ้ายืดพันรอบบริเวณที่บาดเจ็บ (ไม่แน่นเกินไป)
E (Elevation): ยกส่วนที่บาดเจ็บให้สูงกว่าระดับหัวใจ
หากมีอาการปวดมาก บวมมาก หรือผิดรูป ควรรีบไปพบแพทย์`,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBugx5bnwTBLUHlehYkQ23uag-Vsisw0hF1v857iazvZgmMhq9gKKwsI0&s=10' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    insectBite: {
        title: "🐜 แมลงสัตว์กัดต่อย (ไม่รุนแรง)",
        text: `1. ล้างบริเวณที่ถูกกัดต่อยด้วยสบู่และน้ำสะอาด
2. ประคบเย็นเพื่อลดอาการบวมและคัน
3. ทาคาลาไมน์โลชั่น หรือครีมแก้คัน
4. หลีกเลี่ยงการเกา เพื่อป้องกันการติดเชื้อ
หากมีอาการแพ้รุนแรง (เช่น หายใจลำบาก, หน้าบวม, ผื่นขึ้นทั่วตัว) ควรรีบไปพบแพทย์ฉุกเฉิน`,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbqETo6ubPE2VQSkRbhpR6rmkkxeBLw2xZmfC2HBWbdteL76L30njLviM&s=10' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    choking: {
        title: "😵 สำลักอาหาร",
        text: `1. ถามผู้ป่วยว่ายังสามารถพูดหรือไอได้หรือไม่
2. ถ้ายังพูดหรือไอได้ ให้กระตุ้นให้ไอแรง ๆ เพื่อขับวัตถุออก
3. ถ้าหายใจไม่ได้ พูดไม่ได้ หรือไม่มีเสียงไอ ให้ทำ Heimlich maneuver:
   - ยืนด้านหลังผู้ป่วย โอบรอบเอว
   - กำมือแล้ววางเหนือสะดือเล็กน้อย
   - ใช้มืออีกข้างจับกำปั้นแล้วดึงขึ้น-เข้าหาตัวอย่างแรง
   - ทำซ้ำจนกว่าวัตถุจะหลุด หรือผู้ป่วยหมดสติ
4. หากหมดสติ ให้โทร 1669 และเริ่ม CPR ทันที`,
        image: 'https://www.rama.mahidol.ac.th/ramachannel/wp-content/uploads/2023/11/%E0%B8%A5%E0%B8%B1%E0%B8%94%E0%B8%84%E0%B8%B4%E0%B8%A7Info_%E0%B8%AA%E0%B8%B3%E0%B8%A5%E0%B8%B1%E0%B8%81.jpg' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    fainting: {
        title: "🌀 หมดสติ",
        text: `1. ให้ผู้ป่วยนอนราบ และยกขาทั้งสองข้างสูงประมาณ 12 นิ้ว
2. คลายเสื้อผ้าที่รัดแน่น เช่น เข็มขัด เนกไท
3. ตรวจสอบการหายใจและชีพจร
4. ถ้าหายใจปกติ ให้นอนตะแคง (ท่าฟื้นคืนสติ)
5. ถ้าไม่หายใจ ให้โทร 1669 และเริ่มทำ CPR ทันที`,
        image: 'https://pbs.twimg.com/media/DJljD7TUQAEQxz2.jpg:large' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    nosebleed: {
        title: "👃 เลือดกำเดาไหล",
        text: `1. ให้นั่งเอนตัวไปข้างหน้าเล็กน้อย (อย่าแหงนหน้า)
2. ใช้นิ้วบีบจมูกทั้งสองข้างเป็นเวลา 10 นาที
3. หายใจทางปาก และนั่งพักเงียบ ๆ
4. ห้ามแคะ แหย่ หรือสั่งน้ำมูกแรง
5. หากเลือดยังไม่หยุดใน 20 นาที หรือมีเลือดออกจำนวนมาก ควรรีบไปพบแพทย์`,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgfPjVBiHV9Vo-7Wt1cGRm3U_NyT1vqE-EHLyQGq9fqchZC-cYerAl2jQ&s=10' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    poisoning: {
    title: "☠️ อาหารเป็นพิษ/สารพิษ",
    text: `🧴 แนวทางการปฐมพยาบาล:
1. หากอาเจียนหรือมีอาการคลื่นไส้ ให้ดื่มน้ำเกลือแร่ทดแทน
2. ห้ามทำให้อาเจียนถ้าไม่แน่ใจว่าสารพิษชนิดใด
3. เก็บตัวอย่างสารพิษ/อาหารไว้ให้แพทย์ตรวจ`,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiwmSuyZHRFGZ8SPE2gTLNR4r1Y87Pz9N812x8jyGp8rNwgAxaQguXb0n4&s=10' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    hypoglycemia: {
    title: "🍬 ภาวะน้ำตาลในเลือดต่ำ",
    text: `⚠️ แนวทางการดูแล:
1. ผู้ป่วยอาจมีอาการเวียนศีรษะ เหงื่อออก ตัวสั่น หิว ใจสั่น หรือพูดไม่ชัด
2. หากรู้สึกตัว ให้รีบให้ดื่มน้ำหวาน น้ำผลไม้ หรือกินลูกอมทันที
3. รอ 10-15 นาที หากอาการไม่ดีขึ้น ให้กินน้ำตาลเพิ่มเติม
4. หากหมดสติ ห้ามป้อนอาหารหรือเครื่องดื่ม และรีบโทร 1669 หรือพาไปโรงพยาบาลทันที`,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXoYvCDv-oVSbZc-36bfGHmQbo0IlZj2hmgK8yrvot79n-3rPC5Bq6ymAM&s=10' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    seizure: {
    title: "😵 อาการชัก",
    text: `⚠️ แนวทางการดูแล:
1. อยู่กับผู้ป่วยจนกว่าจะหยุดชัก ห้ามปล่อยให้อยู่คนเดียว
2. วางผู้ป่วยให้นอนตะแคง เพื่อป้องกันการสำลัก
3. เคลียร์พื้นที่รอบตัวให้ปลอดภัย และป้องกันไม่ให้ศีรษะกระแทก
4. ห้ามง้างปาก หรือใส่สิ่งของใดๆ เข้าไปในปาก
5. หลังชัก ควรปล่อยให้พัก และหากหมดสติหรือชักนานเกิน 5 นาที ควรโทร 1669 ทันที`,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgnR5MkNd27H5FI3xCVuC-3M8YSxPp0snBqWpNDqXdBKgPwcq8BQdndpvM&s=10' // ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
    },
    allergicReaction: {
    title: "😨 อาการแพ้รุนแรง (Anaphylaxis)",
    text: `⚠️ แนวทางการดูแล:
1. สังเกตอาการ: ผื่นลมพิษ หายใจลำบาก หน้าบวม ปากบวม เสียงแหบ ใจสั่น หรือหมดสติ
2. หากมีปากบวม/หายใจไม่ออก รีบโทร 1669 ทันที
3. ถ้ามี *EpiPen* (ยาฉีดอะดรีนาลีน) ให้ใช้ทันทีตามคำแนะนำ
4. ให้นอนราบ ยกขาสูง หากหมดสติแต่ยังหายใจ
5. ห้ามให้รับประทานหรือดื่มอะไรหากมีอาการบวมในปากหรือหมดสติ`,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCytDrolOq92Gj65kj2vE7GwgutqaLDZ_FoZg59v_MRvkaf3p-F7vLLpM&s=10'// ต้องมีไฟล์รูปภาพนี้ในโฟลเดอร์ images
},

};

// เพิ่ม Event Listener เมื่อ Dropdown ถูกเลือกค่าใหม่
conditionSelect.addEventListener('change', function() {
    const selectedCondition = conditionSelect.value; // ดึงค่า value ที่ถูกเลือก

    if (selectedCondition) { // ถ้ามีการเลือกอาการ (ไม่ใช่ "-- กรุณาเลือก --")
        const data = instructionsData[selectedCondition]; // ดึงข้อมูลคำแนะนำจาก Object

        // แสดงข้อมูลบนหน้าเว็บ
        instructionTitle.textContent = data.title;
        instructionText.textContent = data.text;
        
        // ตรวจสอบว่ามีรูปภาพหรือไม่ ถ้ามีให้แสดง ถ้าไม่มีให้ซ่อน
        if (data.image) {
            instructionImage.src = data.image;
            instructionImage.alt = data.title;
            instructionImage.style.display = 'block'; // แสดงรูปภาพ
        } else {
            instructionImage.style.display = 'none'; // ซ่อนรูปภาพถ้าไม่มี
        }

        instructionArea.style.display = 'block'; // แสดงส่วนคำแนะนำ
    } else {
        // ถ้าเลือก "กรุณาเลือก" ให้ซ่อนส่วนคำแนะนำ
        instructionTitle.textContent = '';
        instructionText.textContent = '';
        instructionImage.src = '';
        instructionImage.alt = '';
        instructionImage.style.display = 'none';
        instructionArea.style.display = 'none';
    }
});

// กำหนดให้ซ่อน instructionArea ไว้ก่อนในตอนเริ่มต้น
instructionArea.style.display = 'none';
