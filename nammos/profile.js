const logo = document.getElementById("logo");

document.addEventListener("mousemove", (e) => {
    // ตำแหน่งกลางของโลโก้
    const rect = logo.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // หาค่าความต่างจากเมาส์
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    // ค่าการขยับ (ปรับได้)
    const rotateX = deltaY * 0.05;
    const rotateY = deltaX * 0.05;

    // เปลี่ยน transform
    logo.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.1)`;
});

// กลับสู่ปกติเมื่อเมาส์ออก
document.addEventListener("mouseout", () => {
    logo.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
});
