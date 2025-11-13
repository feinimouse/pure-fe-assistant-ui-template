import { createBrowserRouter } from 'react-router-dom'
import Hello from '@/pages/hello';
import ConsumeAssistant from '@/pages/consume-assistant';

export default createBrowserRouter([
    {
        path: '/',
        element: <Hello />
    },
    {
        path: '/test',
        element: <ConsumeAssistant />
    }
], {
    basename: import.meta.env.BASE_URL
});