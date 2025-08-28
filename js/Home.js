// Mock Database
window.InvoiceDB = (function() {
  
  // สุ่มเลขใบ
  function randomInvoiceNo() {
    return "INV-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
  }

  // สุ่ม dd/mm/yyyy
  function formatDate(d) {
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  // สุ่ม issue date
  function randomIssueDate() {
    const today = new Date();
    const offset = Math.floor(Math.random() * 30) * -1;
    const d = new Date(today);
    d.setDate(today.getDate() + offset);
    return d;
  }

  // สุ่ม due date
  function randomDueDate(issueDate) {
    const d = new Date(issueDate);
    const offset = Math.floor(3 + Math.random() * 12);
    d.setDate(issueDate.getDate() + offset);
    return d;
  }

  // Cap ราคา
  const itemPriceCaps = {
    "ข้าวไข่เจียว": [30, 60],
    "ค่า PC": [20000, 60000],
    "ค่ารถ": [300000, 1200000],
    "ค่าเทอม": [8000, 50000],
    "ติดหนี้เพื่อน": [1000, 30000],
    "ค่าบ้าน": [100000, 500000],
    "ค่าทำเกม": [50000, 300000],
    "ค่าประกัน": [5000, 80000],
    "ค่าบัตรเครดิต": [3000, 90000],
  };

  const itemTemplates = Object.keys(itemPriceCaps);

  // รายชื่อจังหวัด
  const provinces = [
    {name: "Bangkok", zip: "1410"},
    {name: "Chiang Mai", zip: "5344"},
    {name: "Chiang Rai", zip: "5710"},
    {name: "Khon Kaen", zip: "4223"},
    {name: "Ubon Ratchathani", zip: "3134"},
    {name: "Phuket", zip: "8224"},
    {name: "Songkhla", zip: "9896"},
    {name: "Chonburi", zip: "2232"},
    {name: "Rayong", zip: "2242"},
    {name: "Surat Thani", zip: "8413"},
  ];

  const thaiNames = [
    "นายพัฒนพงษ์ ศิริพันธ์",
  ];

  // สุ่ม Item / ราคา
  function randomItems() {
    const count = Math.min(itemTemplates.length, Math.floor(2 + Math.random() * 4));
    const pool = [...itemTemplates];
    const items = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      const desc = pool.splice(idx, 1)[0];

      const [min, max] = itemPriceCaps[desc];
      const unit = Math.floor(min + Math.random() * (max - min));
      let qty; if (desc === "ค่าบ้าน") {
        qty = Math.floor(1 + Math.random() * 2)
      } else {
        qty = Math.floor(1 + Math.random() * 5)
      }
      

      items.push({ desc, unit, qty, unitName: "บาท" });
    }
    return items;
  }

  // สุ่ม Tax ID
  function randomTaxId() {
    let s = "";
    for (let i = 0; i < 13; i++) {
      s += Math.floor(Math.random() * 10);
    }
    return s;
  }

  // สุ่มเลขอ้างอิง
  function randomRef() {
    return "JCC-" + Math.floor(10000 + Math.random() * 90000);
  }

  // สุ่มชื่อผู้ติดต่อ
  function randomAttention() {
    const names = ["Jo", "Mark", "John", "Jane", "Tom", "Mary"];
    return names[Math.floor(Math.random() * names.length)];
  }

  // สุ่มที่อยู่
  function randomThaiAddress() {
    const houseNo = Math.floor(1 + Math.random() * 999);
    const streetNames = ["Mach 7", "Loli 33", "Central Ave", "Market Av", "Amazon Az"];
    const street = streetNames[Math.floor(Math.random() * streetNames.length)];
    const province = provinces[Math.floor(Math.random() * provinces.length)];
    return `${houseNo} ${street}, ${province.name} ${province.zip}, Thailand`;
  }

  // สุ่มที่อยู่
  function generateInvoice() {
    const items = randomItems();
    const subtotal = items.reduce((s, it) => s + it.unit * it.qty, 0);
    const taxRate = 0.07;
    const total = subtotal + subtotal * taxRate;

    const issueDate = randomIssueDate();
    const dueDate = randomDueDate(issueDate);

    return {
      invoiceNo: randomInvoiceNo(),
      date: formatDate(issueDate),
      dueDate: formatDate(dueDate),
      issuedTo: {
        name: thaiNames[Math.floor(Math.random() * thaiNames.length)],
        company: "Mr. Pattanapong Siripun (67403418)",
        address: randomThaiAddress(),
        taxId: randomTaxId(),
        attention: randomAttention(),
        email: "Test" + Math.floor(Math.random() * 999) + "@mail.com",
        tel: "09" + Math.floor(100000000 + Math.random() * 899999999)
      },
      reference: randomRef(),
      payTo: {
        bank: "Bank " + Math.floor(Math.random() * 100),
        accountName: "Account Owner " + Math.floor(Math.random() * 999),
        accountNo: Math.floor(1000 + Math.random() * 9000) + " " + Math.floor(1000 + Math.random() * 9000)
      },
      items,
      taxRate,
      subtotal,
      total
    };
  }

  return {
    getByCitizenId() {
      return generateInvoice();
    }
  };

})();

