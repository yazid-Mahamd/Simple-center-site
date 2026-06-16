function bookCourse(courseName) {
  const studentName = prompt("ادخل اسمك:");
  const phone = prompt("ادخل رقم الهاتف:");

  if (studentName && phone) {
    const booking = {
      name: studentName,
      phone: phone,
      course: courseName,
      time: new Date().toLocaleString()
    };

    // حفظ البيانات في LocalStorage
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("تم الحجز بنجاح ✅");
  } else {
    alert("يجب إدخال الاسم ورقم الهاتف");
  }
}
