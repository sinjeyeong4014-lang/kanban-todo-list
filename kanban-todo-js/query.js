//기본 조건
const defaultOptions = {
  keyword: "",
  category: "all",
  priority: "all",
  sortBy: "createdAt",
  sortDirection: "desc",
};

//현재 조건 - {...~}로 복사
let viewOptions = { ...defaultOptions };

//현재 조건을 읽기만 하는 함수
function getViewOptions() {
  return { ...viewOptions };
}

//현재 조건을 바꾸는 함수
function setViewOptions(changes) {
  viewOptions = { ...viewOptions, ...changes };
  syncControls();
  renderSummary();
  update();
}

//html 요소를 변수에 담기 - document.querySelectAll(".클래스명")
const searchForms = document.querySelectorAll(".todo-search-form");
const searchInputs = document.querySelectorAll(".search-input");
const categorySelects = document.querySelectorAll(".todo-category");
const prioritySelects = document.querySelectorAll(".todo-priority");
const sortSelects = document.querySelectorAll(".todo-sort");
const resetButtons = document.querySelectorAll(
  ".filter-reset-btn, .mb-reset-btn",
);
const summaries = document.querySelectorAll(".third-line");

// pc와 모바일 화면 값 맞추기
function syncControls() {
  categorySelects.forEach((element) => {
    element.value = viewOptions.category;
  });
  prioritySelects.forEach((element) => {
    element.value = viewOptions.priority;
  });
  sortSelects.forEach((element) => {
    element.value = `${viewOptions.sortBy}-${viewOptions.sortDirection}`;
    //sortBy와 sortDirection을 읽어 value값을 만들어낸다.
  });
  searchInputs.forEach((element) => {
    if (element !== document.activeElement) {
      element.value = viewOptions.keyword;
      //입력중이 아닌 검색 창에도(pc/mobile) 현재 검색어를 채워넣어 pc와 모바일 동기화 시킴(pc에서 모바일로 화면이 바뀌어도 검색창에 그대로 남아있게 함)
    }
  });

  [...categorySelects, ...prioritySelects, ...sortSelects].forEach((select) => {
    select._syncCustom?.();
  });
}

//필터검색영역 맨 밑에 요약 문구 (전체 카테고리 · 우선순위 전체 · 최근 등록순)
const categoryLabels = {
  all: "전체 카테고리",
  planning: "기획 · 계획",
  design: "디자인 · 창작",
  development: "개발 · 작업",
  study: "공부 · 자기계발",
  health: "건강 · 자기관리",
  life: "생활 · 집안일",
  outing: "약속 · 외출",
  other: "기타",
};

const priorityLabels = {
  all: "우선순위 전체",
  high: "우선순위 높음",
  medium: "우선순위 중간",
  low: "우선순위 낮음",
};

const sortLabels = {
  "createdAt-desc": "최근 등록순",
  "createdAt-asc": "오래된 등록순",
  "updatedAt-desc": "최근 수정순",
  "updatedAt-asc": "오래된 수정순",
  "priority-desc": "우선순위 높은순",
  "priority-asc": "우선순위 낮은순",
};

function renderSummary() {
  const categoryText = categoryLabels[viewOptions.category];
  const priorityText = priorityLabels[viewOptions.priority];
  const sortText =
    sortLabels[`${viewOptions.sortBy}-${viewOptions.sortDirection}`];

  summaries.forEach((element) => {
    element.innerHTML = `
      <p>${categoryText}</p>
      <span aria-hidden="true">·</span>
      <p>${priorityText}</p>
      <span aria-hidden="true">·</span>
      <p>${sortText}</p>
    `;
  });
}

//검색어입력
searchInputs.forEach((input) => {
  input.addEventListener("input", (event) => {
    setViewOptions({ keyword: event.target.value });
  });
});

//엔터 검색 버튼 눌렀을때 새로고침 막음
searchForms.forEach((form) => {
  //pc,mobile 두 버전이 있어서 포이치를 씀
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});

//카테고리 선택
categorySelects.forEach((select) => {
  select.addEventListener("change", (event) => {
    setViewOptions({ category: event.target.value });
  });
});

//우선순위 선택
prioritySelects.forEach((select) => {
  select.addEventListener("change", (event) => {
    setViewOptions({ priority: event.target.value });
  });
});

//정렬 선택
sortSelects.forEach((select) => {
  select.addEventListener("change", (event) => {
    const [sortBy, sortDirection] = event.target.value.split("-"); //createdAt-desc를 "-"로 쪼개 sortBy, sortDirection에 나눠 담기
    setViewOptions({ sortBy, sortDirection }); //정렬기준, 방향을 객체로 담아서 헌재조건반영하기
  });
});

//필터 초기화 버튼
resetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setViewOptions({
      category: defaultOptions.category,
      priority: defaultOptions.priority,
      sortBy: defaultOptions.sortBy,
      sortDirection: defaultOptions.sortDirection,
    });
  });
});

//우선순위를 숫자로 변경
const priorityOrder = { high: 3, medium: 2, low: 1 };

function getVisibleTodos(todos, options) {
  const keyword = options.keyword.trim().toLowerCase();

  const filteredTodos = todos.filter((todo) => {
    const matchKeyword =
      keyword === "" ||
      todo.title.toLowerCase().includes(keyword) ||
      todo.description.toLowerCase().includes(keyword);

    const matchCategory =
      options.category === "all" || todo.category === options.category;

    const matchPriority =
      options.priority === "all" || todo.priority === options.priority;

    return matchKeyword && matchCategory && matchPriority;
  });

  const direction = options.sortDirection === "asc" ? 1 : -1;

  return [...filteredTodos].sort((a, b) => {
    if (options.sortBy === "priority") {
      return (
        (priorityOrder[a.priority] - priorityOrder[b.priority]) * direction
      );
    }
    return (
      (new Date(a[options.sortBy]) - new Date(b[options.sortBy])) * direction
    );
  });
}

syncControls();
renderSummary();
update();

//Kanban Board 미디어 쿼리
const mobileTabButtons = document.querySelectorAll(".mobile-tab-btn");
const kanbanStates = document.querySelectorAll("#kanban-state > div");

mobileTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedStatus = button.dataset.status;

    mobileTabButtons.forEach((tab) => {
      tab.classList.remove("is-mobile-active", "is-active");
      tab.setAttribute("aria-selected", "false");
    });

    button.classList.add("is-mobile-active", "is-active");
    button.setAttribute("aria-selected", "true");

    kanbanStates.forEach((state) => {
      state.classList.remove("is-mobile-active");
    });

    let selectedState;

    if (selectedStatus === "progress") {
      selectedState = document.querySelector(".state-in-progress");
    } else if (selectedStatus === "todo") {
      selectedState = document.querySelector(".state-todo");
    } else if (selectedStatus === "done") {
      selectedState = document.querySelector(".state-done");
    }

    selectedState.classList.add("is-mobile-active");

    update();
  });
});

//커스텀 드롭다운
const customSelectClosers = [];

function closeAllCustomSelects(except) {
  customSelectClosers.forEach((close) => close !== except && close());
}

function enhanceSelect(select) {
  const host = select.parentElement; // .category-select 등
  const wrap = select.closest('[class$="wrap"]');
  const label = wrap.querySelector("label");
  if (!label.id) label.id = `${select.id}-label`;

  //목록 데이터 만들기(optgroup 포함)
  const items = [];
  const list = document.createElement("ul");
  list.className = "custom-select-list";
  list.setAttribute("role", "listbox");
  list.tabIndex = -1;

  const addOption = (option) => {
    const li = document.createElement("li");
    li.setAttribute("role", "option");
    li.textContent = option.textContent;
    li.dataset.value = option.value;
    list.appendChild(li);
    items.push(li);
  };

  [...select.children].forEach((child) => {
    if (child.tagName === "OPTGROUP") {
      const groupLi = document.createElement("li");
      groupLi.className = "group-label";
      groupLi.setAttribute("role", "presentation");
      groupLi.textContent = child.label;
      list.appendChild(groupLi);
      [...child.children].forEach(addOption);
    } else {
      addOption(child);
    }
  });

  //트리거 버튼
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "custom-select-trigger";
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-labelledby", label.id);

  const root = document.createElement("div");
  root.className = "custom-select";
  root.append(trigger, list);

  select.classList.add("is-enhanced");
  host.appendChild(root);

  let activeIndex = -1;

  const setActive = (index) => {
    items.forEach((li) => li.classList.remove("active"));
    activeIndex = index;
    if (items[index]) {
      items[index].classList.add("active");
      items[index].scrollIntoView({ block: "nearest" });
    }
  };

  const refresh = () => {
    const selectedValue = select.value;
    items.forEach((li) => {
      li.setAttribute(
        "aria-selected",
        String(li.dataset.value === selectedValue),
      );
    });
    trigger.textContent =
      select.options[select.selectedIndex]?.textContent ?? "";
  };

  const open = () => {
    closeAllCustomSelects(close);
    root.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
    setActive(items.findIndex((li) => li.dataset.value === select.value));
  };

  function close() {
    root.classList.remove("open");
    trigger.setAttribute("aria-expanded", "false");
    items.forEach((li) => li.classList.remove("active"));
  }
  customSelectClosers.push(close);

  const choose = (li) => {
    select.value = li.dataset.value;
    // 기존 change 리스너(setViewOptions) 그대로 동작
    select.dispatchEvent(new Event("change", { bubbles: true }));
    refresh();
    close();
    trigger.focus();
  };

  trigger.addEventListener("click", () => {
    root.classList.contains("open") ? close() : open();
  });

  items.forEach((li, i) => {
    li.addEventListener("click", () => choose(li));
    li.addEventListener("mouseenter", () => setActive(i));
  });

  //키보드 조작
  trigger.addEventListener("keydown", (e) => {
    const isOpen = root.classList.contains("open");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen) return open();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((activeIndex + step + items.length) % items.length);
    } else if ((e.key === "Enter" || e.key === " ") && isOpen) {
      e.preventDefault();
      if (items[activeIndex]) choose(items[activeIndex]);
    } else if (e.key === "Escape" && isOpen) {
      close();
    } else if (e.key === "Tab") {
      close();
    }
  });

  select._syncCustom = refresh;
  refresh();
}

document
  .querySelectorAll(".todo-category, .todo-priority, .todo-sort")
  .forEach(enhanceSelect);

//바깥 클릭 시 닫기
document.addEventListener("click", (e) => {
  if (!e.target.closest(".custom-select")) closeAllCustomSelects();
});
