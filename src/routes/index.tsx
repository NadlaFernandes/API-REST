import { createBrowserRouter } from 'react-router-dom';
import {Pilha} from '../pages/pilha';
import {Fila} from '../pages/Fila';
import {Lista} from '../pages/Lista';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Pilha />, // Página inicial
  },
  {
    path: "/pilha",
    element: <Pilha />,
  },
  {
    path: "/fila",
    element: <Fila />,
  },
  {
    path: "/lista",
    element: <Lista />,
  },
]);