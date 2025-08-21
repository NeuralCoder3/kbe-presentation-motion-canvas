import {Circle, Gradient, Img, Latex, Layout, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {beginSlide, createRef, Vector2, waitFor} from '@motion-canvas/core';
import logo from '../../images/logo.png';

export default makeScene2D(function* (view) {

  const gradient = new Gradient({
    type: 'radial',
    fromRadius: 100,
    toRadius: 2000,
    stops: [
      {offset: 0, color: 'lightblue'},
      {offset: 1, color: 'blue'},
    ],
  });
  const bg = <Rect width={"100%"} height={"100%"} fill={gradient} />;
  let slideNumber = 0;
  const reset = function* (name: string | undefined = undefined) {
    slideNumber++;
    yield* beginSlide(name || `slide ${slideNumber}`); // stops for press
    view.removeChildren();
    view.add(bg);
    const logoRef = createRef<Img>();
    const scale = 0.2;
    view.add(<Img ref={logoRef} src={logo} scale={scale}>
      {
        [-5,0,5].map(offsetx => (
          [-5,0,5].map(offsety => (
            <Txt text={`${slideNumber}`} position={[0,70]} fontSize={400} fill={'white'} shadowOffsetX={offsetx} shadowOffsetY={offsety} shadowBlur={10} shadowColor={'black'} />
          ))
        ))
      }
    </Img>);
    logoRef().position([
      view.size.x()/2-scale*logoRef().width()/2*1.4,
      view.size.y()/2-scale*logoRef().height()/2*1.4
    ]);
  }

  {
    view.add(bg);
    // Main logo
    view.add(<Img src={logo} scale={1} position={[view.size.x()/2,0]} />);
    view.add(
      <Layout 
        position={[-400,0]} 
        direction={"column"}
        layout>
        <Txt text={"Knuth Bendix EGraph"} textAlign={"left"} fontSize={100} fill={'black'} />
        <Txt text={"Marcel Ullrich"} textAlign={"left"} fontSize={70} fill={'black'} />
      </Layout>
    );
  }

  yield* reset("Start");
  // Slide 1

  {
    const expression = createRef<Latex>();
    const expressionNode = <Latex ref={expression}
      tex={""} 
      position={[-500, -400]} 
      fontSize={50} 
      fill={'black'} 
    />;
    view.add(expressionNode);
    expression().tex("M(G(I(B), M(F(A),G(B))))")
    yield* expression().tex(String.raw`g(B^{-1})\cdot (f(A)\cdot g(B))`,1)

  }


  yield* waitFor(1);

  yield* reset();
  yield* waitFor(1);

  yield* reset();
  yield* waitFor(1);

  yield* reset();
  yield* waitFor(1);

});