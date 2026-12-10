(() => {
  const menuToggle = document.querySelector("#menuToggle");
  const siteNav = document.querySelector("#siteNav");
  const closeMenu = () => {
    if (!siteNav || !menuToggle) return;
    siteNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const open = siteNav?.hidden ?? true;
    if (siteNav) siteNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", event => {
    if (siteNav && !siteNav.hidden && !siteNav.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  document.querySelectorAll("#siteNav a").forEach(link => link.addEventListener("click", closeMenu));

  window.lucide?.createIcons?.();


  const teamSearch = document.querySelector("#teamSearch");
  const teamCards = [...document.querySelectorAll("[data-team-member]")];
  const teamResultCount = document.querySelector("#teamResultCount");
  const teamNoResults = document.querySelector("#teamNoResults");
  const teamDetails = [
    "4/5|วิทย์-คณิต|assets/members/1.พงศกร","4/5|วิทย์-คณิต|assets/members/2.ธัญชนก","4/5|วิทย์-คณิต|assets/members/3.ผกาวดี","4/9|วิทย์-คณิต|assets/members/4.ธนากร","4/5|วิทย์-คณิต|assets/members/5.ณปภัช","5/7|วิทย์-คณิต|assets/members/6.สุพิชฌาย์.jpg","4/5|วิทย์-คณิต|assets/members/7.ฟารดา","4/6|วิทย์-คณิต|assets/members/8.คณาพงษ์.jpg","4/2|SMET|assets/members/9.ภูริชชญา.jpg","4/5|วิทย์-คณิต|assets/members/10.ฐปนรรฆ์.jpg","4/5|วิทย์-คณิต|assets/members/11.ชุติมา","4/2|SMET|assets/members/12.เกียรติคุณ.jpg","4/5|วิทย์-คณิต|assets/members/13.ศิริพรรณ.jpg","5/7|วิทย์-คณิต|assets/members/14.สิรภัทสร.jpg","5/13|ศิลป์-ภาษา|assets/members/15.กชนิภา","4/1|SMTE|assets/members/16.รุ่งโรจน์.jpg","5/7|วิทย์-คณิต|assets/members/17.รวิสรา","4/2|SMET|assets/members/18.สุพิชชา.jpg","4/5|วิทย์-คณิต|assets/members/19.เมธาวี","4/6|วิทย์-คณิต|assets/members/20.สร้อยฟ้า.jpg","4/5|วิทย์-คณิต|assets/members/21.ญาณาพร","4/7|วิทย์-คณิต|assets/members/22.ณัชชภรณ์.jpg","4/7|วิทย์-คณิต|assets/members/23.พัชรพร","4/16|วิทย์-คณิต|assets/members/24.กุลนัฐฐา.jpg","4/2|SMET|assets/members/25.ณัฐพัฒน์.jpg","4/7|วิทย์-คณิต|assets/members/26.อภิญญา","4/1|SMTE|assets/members/27.เทพทนง","4/7|วิทย์-คณิต|assets/members/28.กิตติ์ศิญานัช.jpg","4/1|SMET|assets/members/29.ปวีร์","4/2|SMTE|assets/members/30.อนุตตรีย์.jpg","4/7|วิทย์-คณิต|assets/members/31.ปุญญพัฒน์.jpg",
    "4/9|วิทย์-คณิต","4/5|วิทย์-คณิต","4/3|IEP","4/6|วิทย์-คณิต","4/15|ศิลป์-คำนวณ","4/6|วิทย์-คณิต","4/2|SMET","4/2|SMET","4/3|IEP","4/5|วิทย์-คณิต","4/6|วิทย์-คณิต","4/4|วิทย์-เทคโนโลยี","4/16|ศิลป์-คำนวณ","4/1|SMTE","4/5|วิทย์-คณิต","4/9|วิทย์-คณิต","4/5|วิทย์-คณิต","4/7|วิทย์-คณิต","4/9|วิทย์-คณิต","4/9|วิทย์-คณิต","4/5|วิทย์-คณิต","4/5|วิทย์-คณิต","4/3|IEP","4/5|วิทย์-คณิต","4/2|SMET","4/2|SMET","4/5|วิทย์-คณิต","4/9|วิทย์-คณิต","4/5|วิทย์-คณิต","4/9|วิทย์-คณิต","4/8|วิทย์-คณิต"
  ];
  teamCards.forEach((card, index) => {
    const [room, program, photo] = (teamDetails[index] || "").split("|");
    if (!room) return;
    card.dataset.search += ` ${room} ${program}`;
    if (photo) {
      const image = document.createElement("img");
      image.className = "team-member-photo";
      image.src = photo;
      image.alt = `ภาพสมาชิก ${card.querySelector("h3")?.textContent || ""}`;
      image.loading = "lazy";
      card.prepend(image);
    }
    const detail = document.createElement("p");
    detail.className = "team-member-detail";
    detail.textContent = `ชั้น ${room} · ${program}`;
    card.append(detail);
  });
  teamSearch?.addEventListener("input", () => {
    const query = teamSearch.value.trim().toLocaleLowerCase();
    let visible = 0;
    teamCards.forEach(card => {
      const match = card.dataset.search.toLocaleLowerCase().includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });
    if (teamResultCount) teamResultCount.textContent = `แสดง ${visible} จาก ${teamCards.length} รายชื่อ`;
    if (teamNoResults) teamNoResults.hidden = visible !== 0;
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
