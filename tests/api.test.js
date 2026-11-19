const { doLogin, addColor, searchColor } = require("../public/js/code.js");

function mockXHR(responseBody) {
  const xhr = {
    open: jest.fn(),
    setRequestHeader: jest.fn(),
    send: jest.fn(function () {
      this.readyState = 4;
      this.status = 200;
      this.responseText = JSON.stringify(responseBody);
      this.onreadystatechange();
    }),
  };
  global.XMLHttpRequest = jest.fn(() => xhr);
  return xhr;
}

describe("AddColor endpoint", () => {
  beforeEach(() => {
    document.body.innerHTML =
      '<input id="colorText" value="Green"><span id="colorAddResult"></span>';
  });

  test("POSTs the expected JSON structure to AddColor.php", () => {
    const xhr = mockXHR({ error: "" });
    addColor();

    expect(xhr.open.mock.calls[0][0]).toBe("POST");
    expect(xhr.open.mock.calls[0][1]).toMatch(/\/AddColor\.php$/);
    expect(JSON.parse(xhr.send.mock.calls[0][0])).toEqual({ color: "Green", userId: 0 });
  });

  test("shows a success message when the API responds", () => {
    mockXHR({ error: "" });
    addColor();
    expect(document.getElementById("colorAddResult").innerHTML).toBe("Color has been added");
  });

  test("does not call the API when the form input is invalid", () => {
    document.getElementById("colorText").value = "   ";
    mockXHR({ error: "" });
    addColor();

    expect(global.XMLHttpRequest).not.toHaveBeenCalled();
    expect(document.getElementById("colorAddResult").innerHTML).toBe("Please enter a color");
  });
});

describe("SearchColors endpoint", () => {
  test("POSTs the search JSON and renders the results array from the response", () => {
    document.body.innerHTML =
      '<input id="searchText" value="bl"><span id="colorSearchResult"></span><p></p>';
    const xhr = mockXHR({ results: ["Blue", "Black"], error: "" });

    searchColor();

    expect(xhr.open.mock.calls[0][1]).toMatch(/\/SearchColors\.php$/);
    expect(JSON.parse(xhr.send.mock.calls[0][0])).toEqual({ search: "bl", userId: 0 });

    const output = document.getElementsByTagName("p")[0].innerHTML;
    expect(output).toContain("Blue");
    expect(output).toContain("Black");
  });
});

describe("Login endpoint", () => {
  test("POSTs credentials to Login.php and handles a failed-login JSON response", () => {
    document.body.innerHTML =
      '<input id="loginName" value="rick"><input id="loginPassword" value="secret">' +
      '<span id="loginResult"></span>';
    const xhr = mockXHR({ id: 0, firstName: "", lastName: "", error: "No Records Found" });

    doLogin();

    expect(xhr.open.mock.calls[0][1]).toMatch(/\/Login\.php$/);
    expect(JSON.parse(xhr.send.mock.calls[0][0])).toEqual({ login: "rick", password: "secret" });
    expect(document.getElementById("loginResult").innerHTML).toBe("User/Password combination incorrect");
  });
});