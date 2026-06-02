prompt a utilizar:
en este proyecto existen muchos errores de inconcistencia y mala arquitectura, pero, por el momento lo    
  que se ha vuelto una necesidad, es la creacion de un sub-proyecto, te pongo en contexto, puedes revisar   
  todo el proyecto y te daras cuenta que es una web corporativa dirigida al sector de automatizacion        
  mecatronica, en la cual tambien manejan un catalogo de productos, el cual tiene como base de datos        
  Firebase para sus productos y usa tambien Cloudinary (creo, no estoy seguro revisa y me avisas)  para     
  almacenar las imagenes de los productos, la idea principal es que en la interfaz del catalogo nosotros    
  tenemos un boton oculto al publico el cual es "IDP" que sirve para indexar productos, osea hacer el crud  
  completo de los productos, pero el detallazo viene cuando el cliente me paso los proyectos ya entregados  
  a clientes finales los cuales iran en la seccion de portafolio de la web, los cuales son muchos por lo    
  tanto no es la mejor estrategia manejarlos desde el html a nivel de codigo, lo mejor seria crear un nuevo 
  subdominio, una nueva web sin indexar a google, la cual sera gestion-skyautomation.vercel.app en la cual haremos el crud tanto para os productos de nuestra web, como de los proyectos que vamos a ingresar en esta ocasion, que es lo que tiene que tener esta web, quiero que sea algo simple pero completo, cuando digo simple me refiero a la interfaz o lo grafico, ya uqe usaras la misma paleta de colores y estetica, pero llevandolo mas a lo minimalista o empresarial, no te preocupes tanto por el disenio ya que el objetivo de esta web sera la funcionalidad sin dejar de lado el responsive,Como sera esta web o cual sera su paso a paso por decirlo asi? Pues primaramente abra un login, un inicio de sesion que lo manejaremos con el mismo login que ya estaba configurado en el boton "IDP" en la interfaz de catalogo del proyecto en el que nos encontramos actualmente, seguidamente, al iniciar sesionveremos la interfaz principal, de preferencia que sea un sidebar al lado izquierdo con las opciones de mantenimientos de productos - catalogo y proyectos - portafolio, porque eso es lo que necesitamos por el momento, y que en cada opcion nos lleve a las interfaces respectivas del crud ya sea de los productos o de los proyectos entregados que van a mostrarse en nuestra interfaz de portafolio del proyecto actual.

  Ok ahora que tenemos la idea de lo que queremos hacer, hay que tener algo en cuenta, los productos se estan manejando en una base de datos de firebase, y las imagenes las estamos almacenando en cloudinary, pero con los proyectos, tendremos otra base de datos de firebase, osea un proyecto aparte de firebase para no llegar al limite diario de lecturas o escrituras gratis, mientras que para el almacenamiento de las imagenes seguiremos usando las mismas API's de cloudinary ya que desconozco si tiene limite diario de lecturas de imagenes pero la seguiremos usando mientras no de problemas, o sino mejor recomiendame algo tu, es mejor crear otra cuenta de cloudinary para las imagenes de los proyectos o manejarlo en la misma por el tema de los creditos? ya que estando en produccion, pues no es una empresa tan conocida pero por si se llega a llenar la web de usarios los primeros dias.
  
  Otro tema, esta nueva web para la gestion la tendremos en una carpeta en mi pc en esta direccion: C:\Users\MANUEL\Documents\DOCS\Cognetix Innovations\Gestion-SkyAutomation-Web

  tambien, ten en cuenta que para este proyecto usaremos react.js como framework con templeate de Vite.

  Asegurandonos completamente de priorizar la seguridad en todo momento, hay que aplicar restricciones de seguridad informatica como unos profesionales en ciberseguridad.

  teniendo cuidado con el hecho de que vamos a crear este nuevo proyecto en la direccion que te he dado en su carpeta aparte como un proyecto aparte, pero en el proyecto en el que nos encontramos actualmente, solo se haran los cambios necesarios para que esto funcione, osea vamos a desligar el boton de "IDP" de este proyecto y vamos a hacer que en el apartedo de portafolio se vean unicamente los proyectos qu enosotros indexemos desde la web de gestion-skyautomation, algo importante, que en la interfaz de los usuarios finales para ver el portafolio no se vean todos los proyectos de una vez, que se vean unos 5, y qbajo que exista un boton u opcion que diga "Ver mas proyectos..." y al darle clic se desplieguen otros 10, y asi consecutivamente, abajo de esos otros 10 que vuelva a aparecer el  Ver mas proyectos..." y salgan mas si es que los hay, cuando se acaben obviamente que no salga la opcion para ver mas.

  otro dato super importante, a la hora de agregar un nuevo producto, asegurate de que pida los campos exactos que estamos mostrando por proyecto terminado: Sector industrial del proyecto, Titulo, Descripcion y tecnologias utilizadas en el proyecto (aca puedes agregar la opcion de ponerle un icono svg a cada tecnologia con un combobox o algo similar para que se vea como los ejemplos proporcionados en la web actual).

  Teniendo en cuenta que en el mantenimiento de proyectos como en el de productos sabes qu ela opcion de editar es muy importante para poder hacer futuros cambios en las tarjetas de los productos o proyectos.

  Dicho todo esto, no hagas ningun cambio todavia, primero, dime que te parece esta nueva implementacion, o que cambiarias o que harias mejor?


por el momento, ya se hizo la estructura pero el problema es que no se ven reflejados los cambios en la bd cuando por ejemplo edito un producto o algo asi, revisa porque no se estan haciendo los cambios a la hora de hacer el crud a los productos y evita que eso suceda en los proyectos, porque intento hacer cambios en la descripcion de un producto y no se ve reflejada en la web principal ni al salir y volver a entrar a la descripcion del producto en la web de gestion, este es el prompt que te habia hehoc:
no, aun no se estan guardando las modificaciones en la bd porque hago cambios por ejemplo 
  en la descripcion de un produtco, le doy a guardar cambios y nada, me gustaria tambien    
  que al igual que en el aweb principal, a la hora de guardar un producto o hacer un cambio 
  en esta me salga una alerta confirmando "los cambios se guardaron correctamente" o "se    
  agrego producto correctamente" o algo asi