import { useState, useEffect } from 'react';
import { treaty } from '@elysiajs/eden';
import { io } from 'socket.io-client';
import type { AppType } from '../../../backend/src/server';

export default function KanbanApp() {
  const app = treaty<AppType>('http://localhost:3000');
  const socket = io('http://localhost:3000');
  return (
    <>
      <div>Kanban app</div>
    </>
  );
}
