import { Btn } from '@/components/Btn';
export default function NotFound() { return <section className="thanks wrap"><h1>This room is not on the plan</h1><p className="lead">The page may have moved. These doors are open.</p><div className="btns"><Btn href="/">Go home</Btn><Btn href="/projects" kind="line">See projects</Btn></div></section>; }
