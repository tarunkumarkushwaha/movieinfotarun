import { useRouteError } from 'react-router-dom'
import Header from './Header';

export default function Error() {
  const error = useRouteError()
  console.log(error);
  return <div>
    <Header/>
    Something went wrong.
    </div>
}
