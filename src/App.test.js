import { act, fireEvent, render, screen, within } from "@testing-library/react";
import AllBlogs from "./components/AllBlogs";
import HighRiskPregnancyBlog from "./pages/blog6HighRiskPregnancy";
import MenstrualHealthBlog from "./pages/blog5MenstrualHealth";
import ScrollToTop from "./ScrollToTop";
import Contact from "./components/Contact";
import App from "./App";
import Navbar from "./components/Navbar";
import GeneralSurgery from "./pages/GeneralSurgery";
import Hernia from "./pages/GS32Hernia";
import EggFreezing from "./pages/RP7EggFreezing";
import AboutUs from "./pages/AboutUs";
import AppointmentPage from "./pages/AppointmentPage";
import DoctorProfile from "./pages/DoctorProfile";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import BookAppointment from "./pages/BookAppointment";
import Gallery from "./components/Gallery";
import CoreValues from "./pages/CoreValues";

// CRA's Jest resolver predates package exports. Use the installed router's CJS entry.
jest.mock("react-router-dom", () => {
  global.TextEncoder = require("util").TextEncoder;
  return require("react-router");
}, { virtual: true });

// Swiper ships ESM. Layout, looping and controls are checked in a browser.
jest.mock("swiper/react", () => ({
  Swiper: ({ children }) => <div>{children}</div>,
  SwiperSlide: ({ children }) => <div>{children}</div>,
}), { virtual: true });
jest.mock("swiper/modules", () => ({}), { virtual: true });
jest.mock("swiper/css", () => ({}), { virtual: true });
jest.mock("swiper/css/navigation", () => ({}), { virtual: true });
jest.mock("swiper/css/pagination", () => ({}), { virtual: true });

describe("promotional landing pages", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    window.scrollTo = jest.fn();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    window.history.replaceState({}, "", "/");
  });

  function openPage(slug) {
    window.history.replaceState({}, "", "/ads/" + slug + "?utm_source=campaign");
    const { container } = render(<App />);
    const dialog = container.querySelector("dialog");
    // The test DOM does not implement native dialog methods.
    dialog.showModal = jest.fn(() => dialog.setAttribute("open", ""));
    dialog.close = () => dialog.removeAttribute("open");
    return dialog;
  }

  test.each([
    ["clinic", /Sukam Speciality/i],
    ["dr-anitha-a-manoj", /Dr. Anitha A Manoj/],
    ["dr-manoj-karthik", /Dr. Manoj Karthik/],
  ])("%s only offers booking and opens once automatically", (slug, heading) => {
    const dialog = openPage(slug);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
    if (slug === "clinic") {
      expect(screen.getByRole("img", { name: /laparoscopic surgery.*ultrasound consultation/i }))
        .toHaveAttribute("src", "sukam-surgery-and-womens-care.webp");
    }
    expect(document.querySelector("header, nav, aside, a, iframe")).toBeNull();
    expect(within(screen.getByRole("contentinfo")).getByText("Clinic timings")).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(2);
    fireEvent.scroll(window, { target: { scrollY: 100 } });
    act(() => jest.advanceTimersByTime(3999));
    expect(dialog.showModal).not.toHaveBeenCalled();
    act(() => jest.advanceTimersByTime(1));
    expect(dialog.showModal).toHaveBeenCalledTimes(1);
    const language = within(dialog).getByRole("combobox", { name: "Call Language" });
    expect(language).toBeRequired();
    expect(Array.from(language.options, item => item.value)).toEqual(["", "English", "Kannada", "Tamil", "Telugu", "Hindi"]);
    expect(within(dialog).getByLabelText(/Email/)).toHaveAttribute("type", "email");
    fireEvent.click(within(dialog).getByRole("button", { name: "Close form" }));
    fireEvent.scroll(window, { target: { scrollY: 100 } });
    expect(dialog.showModal).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Book Appointment" }));
    expect(dialog.showModal).toHaveBeenCalledTimes(2);
  });

  test("the clinic timer does not interrupt a manual booking", () => {
    const dialog = openPage("clinic");
    fireEvent.click(screen.getByRole("button", { name: "Book Appointment" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Close form" }));
    act(() => jest.advanceTimersByTime(4000));
    expect(dialog.showModal).toHaveBeenCalledTimes(1);
  });

  test("the clinic timer leaves visitors typing in the bottom form alone", () => {
    const dialog = openPage("clinic");
    fireEvent.focus(within(screen.getByRole("main")).getByLabelText("Name"));
    act(() => jest.advanceTimersByTime(4000));
    expect(dialog.showModal).not.toHaveBeenCalled();
  });

  test("the delayed popup and inline copy share the doctor and draft", () => {
    const send = jest.spyOn(window, "open").mockImplementation(() => null);
    const dialog = openPage("dr-anitha-a-manoj");
    act(() => jest.advanceTimersByTime(4000));
    expect(dialog.showModal).toHaveBeenCalledTimes(1);
    const popup = within(dialog);
    fireEvent.change(popup.getByLabelText("Name"), { target: { value: "Test Name" } });
    fireEvent.change(popup.getByLabelText(/Email/), { target: { value: "patient+test@example.com" } });
    fireEvent.change(popup.getByRole("combobox"), { target: { value: "Kannada" } });
    fireEvent.change(popup.getByLabelText("Your Enquiry"), { target: { value: "Monday & Tuesday?" } });
    fireEvent.click(popup.getByRole("button", { name: "Close form" }));
    const inline = within(screen.getByRole("main"));
    expect(inline.getByLabelText("Name")).toHaveValue("Test Name");
    expect(inline.getByLabelText(/Email/)).toHaveValue("patient+test@example.com");
    expect(inline.getByRole("combobox")).toHaveValue("Kannada");
    fireEvent.click(inline.getByRole("checkbox"));
    const submit = inline.getByRole("button", { name: /Continue to WhatsApp/ });
    fireEvent.change(inline.getByLabelText("Mobile Number"), { target: { value: "123" } });
    fireEvent.click(submit);
    expect(send).not.toHaveBeenCalled();
    expect(inline.getByRole("status")).toHaveTextContent(/10-digit/);
    fireEvent.change(inline.getByLabelText("Mobile Number"), { target: { value: "+91 98765 43210" } });
    fireEvent.click(submit);
    const url = new URL(send.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe("https://wa.me/919108108980");
    expect(url.searchParams.get("text")).toContain("Email: patient+test@example.com");
    expect(url.searchParams.get("text")).toContain("Call language: Kannada");
    expect(url.searchParams.get("text")).toMatch(/Dr. Anitha A Manoj.*Test Name.*9876543210.*Monday & Tuesday\?/s);
  });
});

test("treatment guides have section links, larger text and a restartable quiz", () => {
  render(<MemoryRouter initialEntries={["/hernia/"]}><Hernia /></MemoryRouter>);
  expect(screen.getByRole("link", { name: "General Surgery" })).toHaveAttribute("href", "/services/surgery");
  expect(screen.getByRole("link", { name: /Book an appointment/i })).toHaveAttribute(
    "href", "/book-appointment?doctor=dr-manoj-karthik"
  );
  const links = within(screen.getByRole("navigation", { name: "On this page" })).getAllByRole("link");
  links.forEach(link => expect(document.querySelector(link.hash)).toHaveTextContent(link.textContent));
  fireEvent.click(screen.getByRole("button", { name: "Larger text" }));
  expect(screen.getByRole("article")).toHaveClass("is-large");
  fireEvent.click(screen.getByText(/Check your understanding/, { selector: "summary" }));
  expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  const total = Number(screen.getByRole("progressbar").getAttribute("max"));
  for (let index = 0; index < total; index++) {
    fireEvent.click(screen.getAllByRole("radio")[0]);
    fireEvent.click(screen.getByRole("button", { name: index === total - 1 ? "See results" : "Next" }));
  }
  expect(screen.getByText(new RegExp("of " + total + " correct$"))).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(screen.getByRole("progressbar")).toHaveValue(0);
});

test("the fertility guide presents its sections together and can read through to the end", () => {
  const synth = { speak: jest.fn(), pause: jest.fn(), resume: jest.fn(), cancel: jest.fn() };
  window.speechSynthesis = synth;
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  try {
    const { unmount } = render(<MemoryRouter initialEntries={["/EggFreezing"]}><EggFreezing /></MemoryRouter>);
    const sections = screen.getByRole("article").querySelectorAll("section");
    expect(sections.length).toBeGreaterThan(5);
    expect(screen.getByLabelText("Jump to section").options).toHaveLength(sections.length + 2);
    const click = name => fireEvent.click(screen.getByRole("button", { name }));
    click("Listen");
    const first = synth.speak.mock.calls[0][0];
    expect(first.text).toEqual(sections[0].querySelector("h2").textContent);
    click("Pause");
    expect(synth.pause).toHaveBeenCalled();
    click("Resume");
    expect(synth.resume).toHaveBeenCalled();
    click("Stop listening");
    act(() => first.onend());
    expect(synth.speak).toHaveBeenCalledTimes(1);
    click("Listen");
    expect(synth.speak).toHaveBeenCalledTimes(2);
    act(() => {
      for (let i = 1; i < synth.speak.mock.calls.length && i < 400; i++) {
        synth.speak.mock.calls[i][0].onend();
      }
    });
    const narration = synth.speak.mock.calls.map(([speech]) => speech.text).join(" ");
    expect(narration).toContain(sections[sections.length - 1].querySelector("h2").textContent);
    expect(narration).not.toContain("Check your understanding");
    click("Listen");
    unmount();
    expect(synth.cancel).toHaveBeenCalledTimes(2);
  } finally {
    delete window.speechSynthesis;
    delete window.SpeechSynthesisUtterance;
  }
});

test("guides explain when reading aloud is unavailable", () => {
  render(<MemoryRouter initialEntries={["/Hernia"]}><Hernia /></MemoryRouter>);
  fireEvent.click(screen.getByRole("button", { name: "Listen" }));
  expect(screen.getByRole("status")).toHaveTextContent("unavailable");
});

test("the homepage offers booking and places services directly after the banner", () => {
  window.scrollTo = jest.fn();
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  render(<App />);
  const hero = screen.getByRole("region", { name: /clinic highlights/i });
  const slides = within(hero).getAllByRole("link", { name: /book an appointment/i });
  expect(slides).toHaveLength(5);
  expect(slides.map(slide => slide.querySelector("img").getAttribute("src")))
    .toEqual(["web1.png", "web2.webp", "web3.webp", "web4.jpg", "web5.jpg"]);
  for (const slide of slides) {
    expect(slide.querySelectorAll("img")).toHaveLength(1);
    expect(slide.querySelector("svg")).toBeNull();
  }
  expect(slides[0]).toHaveAttribute("href", "/book-appointment");
  expect(hero.nextElementSibling).toContainElement(screen.getByText("Sukam Services", { selector: "h2" }));
  for (const link of document.querySelectorAll('footer a[href^="/#"]')) {
    expect(document.getElementById(link.hash.slice(1))).toBeInTheDocument();
  }
});

test("the gallery filters photos and wraps within the selected category", () => {
  render(<Gallery />);
  fireEvent.click(screen.getByRole("button", { name: "Wards" }));
  expect(screen.getAllByRole("img")).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: "Wards photo 1" }));
  fireEvent.click(screen.getByRole("button", { name: "Previous photo" }));
  expect(screen.getAllByAltText("Wards photo 2")).toHaveLength(2);
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.getAllByRole("img")).toHaveLength(2);
});

test("all six core values are visible without a scroll animation", () => {
  render(<CoreValues />);
  expect(screen.getByText("Compassion")).toBeVisible();
  expect(screen.getByText("Lasting relationships")).toBeVisible();
  expect(document.querySelectorAll(".core-value-card")).toHaveLength(6);
});

test("booking validates the mobile number and prepares a WhatsApp request for the selected doctor", () => {
  const open = jest.spyOn(window, "open").mockImplementation(() => null);
  try {
    render(
      <MemoryRouter initialEntries={["/book-appointment?doctor=dr-anitha-a-manoj"]}>
        <BookAppointment />
      </MemoryRouter>
    );
    expect(screen.getByRole("radio", { name: /Dr. Anitha/i })).toBeChecked();
    const phone = screen.getByLabelText("Mobile number");
    const button = screen.getByRole("button", { name: "Continue to WhatsApp" });
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Test Visitor" } });
    fireEvent.change(phone, { target: { value: "123" } });
    fireEvent.change(screen.getByLabelText("Preferred visit date"), { target: { value: "2099-12-12" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByLabelText("Evening"));
    fireEvent.click(button);
    expect(open).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("10-digit");
    fireEvent.change(phone, { target: { value: "+91 90000 00000" } });
    fireEvent.click(button);
    const request = new URL(open.mock.calls[0][0]);
    expect(request.origin + request.pathname).toBe("https://wa.me/919108108980");
    expect(request.searchParams.get("text")).toContain("Dr. Anitha A Manoj");
    expect(request.searchParams.get("text")).toContain("Evening");
    expect(screen.getByRole("status")).toHaveTextContent("Send the message");
    fireEvent.click(screen.getByRole("button", { name: "Tomorrow" }));
    expect(screen.queryByRole("status")).toBeNull();
  } finally {
    open.mockRestore();
  }
});

test("specialties links each heading and all 76 treatments directly to their pages", () => {
  render(<MemoryRouter><Navbar /></MemoryRouter>);
  const trigger = screen.getByRole("button", { name: "Specialties" });
  fireEvent.click(trigger);
  const menu = within(document.getElementById("menu-Specialties"));
  const columns = [
    ["General Surgery", "/services/surgery", 49, "Swelling in the Skin", "/SwellingInTheSkin"],
    ["Obstetrics & Gynaecology", "/services/gynecology", 20, "Normal Pregnancy Care", "/NormalPregnancyCare"],
    ["Reproductive Medicine", "/services/pregnancy", 7, "Infertility - Insights", "/InfertilityInsights"],
  ];
  const links = new Set();
  for (const [name, path, count, treatment, url] of columns) {
    expect(menu.getByRole("link", { name })).toHaveAttribute("href", path);
    const list = within(menu.getByRole("group", { name }));
    const items = list.getAllByRole("link");
    expect(items).toHaveLength(count);
    items.forEach(item => links.add(item.getAttribute("href")));
    expect(list.getByRole("link", { name: treatment })).toHaveAttribute("href", url);
  }
  expect(links.size).toBe(76);
  fireEvent.change(menu.getByRole("searchbox"), { target: { value: "egg freezing" } });
  expect(menu.queryByText("Skin Infections")).not.toBeInTheDocument();
  fireEvent.click(menu.getByRole("link", { name: "Egg Freezing" }));
  expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("a specialty can be filtered by category and searched across categories", () => {
  render(<MemoryRouter><GeneralSurgery /></MemoryRouter>);
  document.getElementById("treatment-directory").scrollIntoView = jest.fn();
  fireEvent.change(screen.getByLabelText("Filter by category"), { target: { value: "Breast Conditions" } });
  expect(screen.queryByText("Skin Infections")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Mastalgia" })).toHaveAttribute("href", "/Mastalgia");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "skin infections" } });
  expect(screen.getByRole("link", { name: "Skin Infections" })).toHaveAttribute("href", "/SkinInfections");
  expect(screen.queryByText("Mastalgia")).not.toBeInTheDocument();
});

test.each([
  ["dr-manoj-karthik", "Prof. Dr. Manoj Karthik S", "/Hernia"],
  ["dr-anitha-a-manoj", "Dr. Anitha A Manoj", "/HighRiskPregnancy"],
])("the directory links to %s with the right booking and treatment links", async (id, name, topic) => {
  render(
    <MemoryRouter initialEntries={["/appointment"]}>
      <Routes>
        <Route path="/appointment" element={<AppointmentPage />} />
        <Route path="/doctor-profile/:doctorId" element={<DoctorProfile />} />
      </Routes>
    </MemoryRouter>
  );
  const card = screen.getByRole("link", { name }).closest("article");
  expect(within(card).getByRole("link", { name: "Book appointment" }))
    .toHaveAttribute("href", "/book-appointment?doctor=" + id);
  fireEvent.click(within(card).getByRole("link", { name: "View profile" }));
  expect(await screen.findByRole("heading", { name, level: 1 })).toBeVisible();
  expect(screen.getByRole("link", { name: "Book an appointment" }))
    .toHaveAttribute("href", "/book-appointment?doctor=" + id);
  expect(document.querySelector('a[href="' + topic + '"]')).toBeInTheDocument();
  const videos = within(screen.getByRole("group", { name: "Choose a video" }));
  const next = videos.getAllByRole("button")[1];
  fireEvent.click(next);
  expect(screen.getByTitle(next.textContent)).toHaveAttribute("src", expect.stringContaining("youtube.com/embed/"));
});

test("home links articles, specialties and doctors and opens one FAQ at a time", () => {
  render(<App />);
  const paths = selector => Array.from(document.querySelectorAll(selector), link => link.pathname);
  expect(paths(".service-main")).toEqual(["/services/surgery", "/services/gynecology", "/services/pregnancy"]);
  expect(paths(".service-doctor")).toEqual(["/doctor-profile/dr-manoj-karthik", "/doctor-profile/dr-anitha-a-manoj", "/doctor-profile/dr-anitha-a-manoj"]);
  expect(paths(".journal-story")).toEqual(["/high-risk-pregnancy", "/menstrual-health", "/hernia-awareness", "/egg-freezing", "/thyroid-fertility"]);
  const first = screen.getByRole("button", { name: /when can I visit/i });
  const booking = screen.getByRole("button", { name: /how do I book/i });
  fireEvent.click(booking);
  expect(first).toHaveAttribute("aria-expanded", "false");
  expect(booking).toHaveAttribute("aria-expanded", "true");
  const answer = document.getElementById(booking.getAttribute("aria-controls"));
  expect(answer).toBeVisible();
  expect(within(answer).getByRole("link")).toHaveAttribute("href", "/book-appointment");
  fireEvent.click(booking);
  expect(answer).not.toBeVisible();
});

test("contact validates the phone and lets visitors reopen their unsent WhatsApp enquiry", () => {
  const open = jest.spyOn(window, "open").mockImplementation(() => null);
  try {
    render(<MemoryRouter><Contact /></MemoryRouter>);
    const fill = (name, value) => fireEvent.change(screen.getByLabelText(name), { target: { value } });
    fill(/your name/i, "Example");
    fill(/mobile number/i, "123");
    fill(/how can we help/i, "Opening hours?");
    const submit = screen.getByRole("button", { name: /continue to whatsapp/i });
    fireEvent.click(submit);
    expect(open).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("valid Indian mobile");
    fill(/mobile number/i, "9876543210");
    fireEvent.click(submit);
    const link = screen.getByRole("link", { name: "Reopen WhatsApp" });
    expect(open).toHaveBeenCalledWith(link.href, "_blank", "noopener,noreferrer");
    expect(new URL(link.href).searchParams.get("text")).toContain("Opening hours?");
    fill(/your name/i, "New name");
    expect(screen.queryByRole("status")).toBeNull();
  } finally {
    open.mockRestore();
  }
});

test("article search includes the full library and can be cleared", () => {
  render(<MemoryRouter><AllBlogs /></MemoryRouter>);
  const search = screen.getByRole("searchbox");
  expect(screen.getAllByRole("link")).toHaveLength(6);
  fireEvent.click(screen.getByRole("button", { name: "Pregnancy" }));
  expect(screen.getByRole("link")).toHaveAttribute("href", "/high-risk-pregnancy");
  fireEvent.click(screen.getByRole("button", { name: "All topics" }));
  fireEvent.change(search, { target: { value: " IRREGULAR " } });
  expect(screen.getByRole("link")).toHaveAttribute("href", "/Blog1IrregularMenstruation");
  fireEvent.change(search, { target: { value: "no match" } });
  expect(screen.getByRole("status")).toHaveTextContent("No matching articles");
  fireEvent.change(search, { target: { value: "" } });
  expect(screen.getAllByRole("link")).toHaveLength(6);
});

test.each([
  ["High-risk pregnancy", HighRiskPregnancyBlog, /when to call maternity care/i, 10],
  ["Understanding menstrual health", MenstrualHealthBlog, /when to seek urgent help/i, 12],
])("%s presents the client guide with its sources and reading controls", (title, Page, warning, count) => {
  const { container } = render(<MemoryRouter><Page /></MemoryRouter>);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(title);
  const menu = within(screen.getByRole("navigation", { name: "On this page" }));
  const jump = menu.getByRole("link", { name: warning });
  expect(container.querySelector(jump.hash)).toHaveTextContent(warning);
  expect(screen.getByRole("button", { name: "Listen" })).toBeEnabled();
  fireEvent.click(screen.getByRole("button", { name: "Larger text" }));
  expect(screen.getByRole("article")).toHaveClass("is-large");
  expect(screen.getByRole("link", { name: "Jump to warning signs" })).toHaveAttribute("href", jump.hash);
  expect(container.querySelectorAll('.post-sources a[href^="https://"]')).toHaveLength(count);
  expect(screen.getByRole("link", { name: "Book an appointment" })).toHaveAttribute(
    "href", "/book-appointment?doctor=dr-anitha-a-manoj"
  );
});

test("the homepage gallery previews five photos and links to the full gallery", () => {
  render(<MemoryRouter><Gallery preview /></MemoryRouter>);
  expect(screen.getAllByRole("img")).toHaveLength(5);
  expect(screen.getByRole("link", { name: /view all photos/i })).toHaveAttribute("href", "/gallery");
  fireEvent.click(screen.getByRole("button", { name: "Wards" }));
  expect(screen.getAllByRole("img")).toHaveLength(2);
});

test("booking date shortcuts follow the Bengaluru calendar and allow a custom date", () => {
  jest.useFakeTimers();
  try {
    jest.setSystemTime(new Date("2026-12-30T20:00:00Z"));
    render(
      <MemoryRouter initialEntries={["/book-appointment?doctor=unknown"]}>
        <BookAppointment />
      </MemoryRouter>
    );
    expect(screen.getByRole("radio", { name: /help me choose/i })).toBeChecked();
    const date = screen.getByLabelText("Preferred visit date");
    const today = screen.getByRole("button", { name: "Today" });
    const tomorrow = screen.getByRole("button", { name: "Tomorrow" });
    expect(date).toHaveAttribute("min", "2026-12-31");
    fireEvent.click(today);
    expect(date).toHaveValue("2026-12-31");
    fireEvent.click(tomorrow);
    expect(date).toHaveValue("2027-01-01");
    expect(today).toHaveAttribute("aria-pressed", "false");
    expect(tomorrow).toHaveAttribute("aria-pressed", "true");
    fireEvent.change(date, { target: { value: "2027-01-05" } });
    expect(tomorrow).toHaveAttribute("aria-pressed", "false");
    expect(date).toHaveValue("2027-01-05");
  } finally {
    jest.useRealTimers();
  }
});

test("booking directions open the clinic map instead of resetting to the top", () => {
  const original = Element.prototype.scrollIntoView;
  const scroll = jest.fn();
  Element.prototype.scrollIntoView = scroll;
  try {
    render(
      <MemoryRouter initialEntries={["/book-appointment"]}>
        <ScrollToTop />
        <Routes>
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole("link", { name: "Get directions" }));
    expect(scroll.mock.instances[0]).toBe(document.getElementById("clinic-map"));
    expect(screen.getByTitle(/Sukam Clinic location/i)).toBeVisible();
  } finally {
    if (original) Element.prototype.scrollIntoView = original;
    else delete Element.prototype.scrollIntoView;
  }
});

test("Founders and Directors retains separate portraits from the booking and profile pages", () => {
  render(<MemoryRouter><AboutUs /></MemoryRouter>);
  const photos = document.querySelectorAll(".about-founders img");
  expect(photos).toHaveLength(2);
  expect(photos[0]).toHaveAttribute("src", "founder-manoj.webp");
  expect(photos[1]).toHaveAttribute("src", "founder-anitha.webp");
});
