// Minimal dispatcher
class Dispatcher {
constructor() {
this._callbacks = {};
this._id = 0;
}


register(cb) {
const id = 'CID_' + this._id++;
this._callbacks[id] = cb;
return id;
}


dispatch(action) {
Object.values(this._callbacks).forEach(cb => cb(action));
}
}


const dispatcher = new Dispatcher();
export default dispatcher;