import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'node:util';

// react-router ждёт TextEncoder, которого нет в jsdom.
Object.assign(globalThis, { TextEncoder, TextDecoder });
