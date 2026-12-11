/* Headshots: assets/team/<name-in-kebab-case>.jpg (or .png/.webp); see its README.
 * `stack: true` shares the previous group's column. */
window.PATHWAY_TEAM = [
  {
    team: "Design",
    icon: "assets/img/teams/design.svg",
    tone: "pink",
    members: [
      { name: "Ethel Ekiye", role: "UI/UX Designer", titles: ["Design Lead"] },
      { name: "Mufidat Abdulsalam", role: "UI/UX Designer" },
      { name: "Chidera Prince Basil", role: "UI/UX Designer" },
      { name: "Taiwo Ariyo", role: "UI/UX Designer" },
    ],
  },
  {
    team: "Frontend",
    icon: "assets/img/teams/frontend.svg",
    tone: "blue",
    members: [
      { name: "Esther Adejola", role: "Frontend Engineer", titles: ["Frontend Lead", "Product Lead"] },
      { name: "Grace Olabode", role: "Frontend Engineer" },
      { name: "Daniel Chisom", role: "Frontend Engineer" },
      { name: "Awoyemi Abiola", role: "Frontend Engineer", titles: ["Team Lead"] },
    ],
  },
  {
    team: "Backend",
    icon: "assets/img/teams/backend.svg",
    tone: "green",
    members: [
      { name: "Donald Ebimobowei", role: "Backend Engineer", titles: ["Backend Lead"] },
      { name: "Shekinah Adeogo", role: "Backend Engineer" },
      { name: "Ebunoluwa Amoo", role: "Backend Engineer" },
      { name: "Glago Gideon", role: "Backend Engineer" },
    ],
  },
  {
    team: "Mobile",
    icon: "assets/img/teams/mobile.svg",
    tone: "coral",
    members: [{ name: "Samuel Akidi", role: "Mobile Engineer", titles: ["Asst. Product Lead"] }],
  },
  {
    team: "Instructor",
    icon: "assets/img/teams/instructor.svg",
    tone: "teal",
    stack: true,
    members: [{ name: "Great Chinonso", role: "Team Instructor" }],
  },
];

(function () {
  "use strict";

  var root = document.getElementById("team");
  if (!root) return;

  var AVATAR = "assets/img/avatar.svg";
  var EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

  function slug(name) {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // Tries each format, then falls back to the avatar
  function photo(member) {
    var img = el("img", "member__photo");
    img.alt = "";
    img.decoding = "async";
    var candidates = member.photo ? [member.photo] : EXTENSIONS.map(function (ext) {
      return "assets/team/" + slug(member.name) + "." + ext;
    });
    var i = 0;
    img.onerror = function () {
      i += 1;
      if (i < candidates.length) {
        img.src = candidates[i];
      } else {
        img.onerror = null;
        img.src = AVATAR;
        img.classList.add("is-avatar");
      }
    };
    img.src = candidates[0];
    return img;
  }

  function memberRow(member) {
    var li = el("li", "member");
    var frame = el("div", "member__frame");
    frame.appendChild(photo(member));
    li.appendChild(frame);

    var text = el("div", "member__text");
    text.appendChild(el("p", "member__name", member.name));
    text.appendChild(el("p", "member__role", member.role));
    if (member.titles && member.titles.length) {
      var chips = el("p", "member__chips");
      member.titles.forEach(function (title) {
        chips.appendChild(el("span", "chip", title));
      });
      text.appendChild(chips);
    }
    li.appendChild(text);
    return li;
  }

  function group(data) {
    var section = el("section", "team-group tone-" + data.tone);
    var head = el("header", "team-group__head");
    var icon = el("img", "team-group__icon");
    icon.src = data.icon;
    icon.alt = "";
    head.appendChild(icon);
    head.appendChild(el("h3", "team-group__name", data.team));
    section.appendChild(head);

    var list = el("ul", "team-group__list");
    data.members.forEach(function (m) {
      list.appendChild(memberRow(m));
    });
    section.appendChild(list);
    return section;
  }

  var columns = [];
  window.PATHWAY_TEAM.forEach(function (data) {
    if (data.stack && columns.length) {
      columns[columns.length - 1].appendChild(group(data));
    } else {
      var col = el("div", "team-col rise");
      col.style.setProperty("--i", columns.length + 2);
      col.appendChild(group(data));
      columns.push(col);
    }
  });

  root.style.setProperty("--cols", columns.length);
  columns.forEach(function (c) {
    root.appendChild(c);
  });
})();
