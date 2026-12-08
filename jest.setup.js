// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";
import { TextEncoder, TextDecoder } from "util";

jest.mock("react-syntax-highlighter", () => ({
	Prism: ({ children }) =>
		require("react").createElement("pre", null, children),
}));

Object.assign(global, { TextDecoder, TextEncoder });
