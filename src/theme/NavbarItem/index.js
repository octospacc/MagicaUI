import NavbarItem from '@theme-original/NavbarItem';

export default function NavbarItemWrapper(props) {
  return (
    <>
      {props.href === '#themes' && (<select class="mu-select" onChange={(e) => {
        document.querySelector('.mu-root').className = `mu-root ${e.target.value}`;
      }}>
        <option value="">Default</option>
        <option value="mu-theme-paper">Paper</option>
        <option value="mu-theme-nes">NES</option>
      </select>) || <NavbarItem {...props} />}
    </>
  );
}
