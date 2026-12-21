let repository = "https://main.hxs.juanvel400.com/archive/living";
let reponame = "living";
let arch = "x86_64";
let packages = null;

function renderPackages() {
  const container = document.querySelector("#packages");
  const count = document.querySelector("#package-count");

  container.replaceChildren();

  count.textContent = `${packages.length} packages found.`;

  packages.forEach((pkg) => {
    const element = document.createElement("div");
    element.id = pkg.name;
    element.classList.add("package");

    const name = document.createElement("h3");
    name.textContent = pkg.name;
    name.classList.add("package-name");

    const version = document.createElement("h3");
    version.classList.add("package-version");
    version.textContent = pkg.version;

    const packageInfoContainer = document.createElement("div");
    packageInfoContainer.classList.add("info-container");

    packageInfoContainer.append(name, version);

    const downloadButton = document.createElement("a");
    downloadButton.classList.add("small-button");
    downloadButton.href = pkg.url;
    downloadButton.textContent = "download";

    const depsSeparator = document.createElement("p");
    depsSeparator.textContent = "depends on:";

    const depends = document.createElement("div");
    depends.classList.add("depends");
    pkg.deps.split(",").forEach((dep) => {
      dep = dep.trim();
      if (dep === "") return;

      const dependency = document.createElement("a");
      dependency.classList.add("dependency");
      dependency.textContent = dep;
      dependency.href = `#${dep}`;

      depends.append(dependency);
    });

    element.append(packageInfoContainer, downloadButton);

    if (depends.children.length !== 0) element.append(depsSeparator);

    element.append(depends);

    container.append(element);
  });
}

async function getRepoPackages() {
  const res = await fetch(`${repository}/${arch}/xpt.index`);

  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`);
  }

  const data = await res.text();

  return data
    .trim()
    .split("\n")
    .map((line) => {
      const [name, version, arch, deps, url, sha256] = line.split("|");
      return { name, version, arch, deps, url, sha256 };
    });
}

async function selectRepository(button) {
  repository = button.dataset.repo;
  reponame = button.id;

  console.log("INFO: using repository '%s'\n", button.dataset.repo);

  packages = await getRepoPackages();
  renderPackages();
}

document.querySelectorAll("button.repo-button").forEach((button) => {
  button.addEventListener("click", async () => {});
});

selectRepository(document.querySelector("#living"));
