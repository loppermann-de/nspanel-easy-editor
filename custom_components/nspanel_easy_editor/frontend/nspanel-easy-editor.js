/* NSPanel Easy Editor – built file, do not edit. Sources: frontend/src. */
/* Includes js-yaml 4.1.0 (MIT, https://github.com/nodeca/js-yaml). */
const YAML = (() => {

/*! js-yaml 4.1.0 https://github.com/nodeca/js-yaml @license MIT */
function isNothing(subject) {
  return (typeof subject === 'undefined') || (subject === null);
}


function isObject(subject) {
  return (typeof subject === 'object') && (subject !== null);
}


function toArray(sequence) {
  if (Array.isArray(sequence)) return sequence;
  else if (isNothing(sequence)) return [];

  return [ sequence ];
}


function extend(target, source) {
  var index, length, key, sourceKeys;

  if (source) {
    sourceKeys = Object.keys(source);

    for (index = 0, length = sourceKeys.length; index < length; index += 1) {
      key = sourceKeys[index];
      target[key] = source[key];
    }
  }

  return target;
}


function repeat(string, count) {
  var result = '', cycle;

  for (cycle = 0; cycle < count; cycle += 1) {
    result += string;
  }

  return result;
}


function isNegativeZero(number) {
  return (number === 0) && (Number.NEGATIVE_INFINITY === 1 / number);
}


var isNothing_1      = isNothing;
var isObject_1       = isObject;
var toArray_1        = toArray;
var repeat_1         = repeat;
var isNegativeZero_1 = isNegativeZero;
var extend_1         = extend;

var common = {
	isNothing: isNothing_1,
	isObject: isObject_1,
	toArray: toArray_1,
	repeat: repeat_1,
	isNegativeZero: isNegativeZero_1,
	extend: extend_1
};

// YAML error class. http://stackoverflow.com/questions/8458984


function formatError(exception, compact) {
  var where = '', message = exception.reason || '(unknown reason)';

  if (!exception.mark) return message;

  if (exception.mark.name) {
    where += 'in "' + exception.mark.name + '" ';
  }

  where += '(' + (exception.mark.line + 1) + ':' + (exception.mark.column + 1) + ')';

  if (!compact && exception.mark.snippet) {
    where += '\n\n' + exception.mark.snippet;
  }

  return message + ' ' + where;
}


function YAMLException$1(reason, mark) {
  // Super constructor
  Error.call(this);

  this.name = 'YAMLException';
  this.reason = reason;
  this.mark = mark;
  this.message = formatError(this, false);

  // Include stack trace in error object
  if (Error.captureStackTrace) {
    // Chrome and NodeJS
    Error.captureStackTrace(this, this.constructor);
  } else {
    // FF, IE 10+ and Safari 6+. Fallback for others
    this.stack = (new Error()).stack || '';
  }
}


// Inherit from Error
YAMLException$1.prototype = Object.create(Error.prototype);
YAMLException$1.prototype.constructor = YAMLException$1;


YAMLException$1.prototype.toString = function toString(compact) {
  return this.name + ': ' + formatError(this, compact);
};


var exception = YAMLException$1;

// get snippet for a single line, respecting maxLength
function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
  var head = '';
  var tail = '';
  var maxHalfLength = Math.floor(maxLineLength / 2) - 1;

  if (position - lineStart > maxHalfLength) {
    head = ' ... ';
    lineStart = position - maxHalfLength + head.length;
  }

  if (lineEnd - position > maxHalfLength) {
    tail = ' ...';
    lineEnd = position + maxHalfLength - tail.length;
  }

  return {
    str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, '→') + tail,
    pos: position - lineStart + head.length // relative position
  };
}


function padStart(string, max) {
  return common.repeat(' ', max - string.length) + string;
}


function makeSnippet(mark, options) {
  options = Object.create(options || null);

  if (!mark.buffer) return null;

  if (!options.maxLength) options.maxLength = 79;
  if (typeof options.indent      !== 'number') options.indent      = 1;
  if (typeof options.linesBefore !== 'number') options.linesBefore = 3;
  if (typeof options.linesAfter  !== 'number') options.linesAfter  = 2;

  var re = /\r?\n|\r|\0/g;
  var lineStarts = [ 0 ];
  var lineEnds = [];
  var match;
  var foundLineNo = -1;

  while ((match = re.exec(mark.buffer))) {
    lineEnds.push(match.index);
    lineStarts.push(match.index + match[0].length);

    if (mark.position <= match.index && foundLineNo < 0) {
      foundLineNo = lineStarts.length - 2;
    }
  }

  if (foundLineNo < 0) foundLineNo = lineStarts.length - 1;

  var result = '', i, line;
  var lineNoLength = Math.min(mark.line + options.linesAfter, lineEnds.length).toString().length;
  var maxLineLength = options.maxLength - (options.indent + lineNoLength + 3);

  for (i = 1; i <= options.linesBefore; i++) {
    if (foundLineNo - i < 0) break;
    line = getLine(
      mark.buffer,
      lineStarts[foundLineNo - i],
      lineEnds[foundLineNo - i],
      mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]),
      maxLineLength
    );
    result = common.repeat(' ', options.indent) + padStart((mark.line - i + 1).toString(), lineNoLength) +
      ' | ' + line.str + '\n' + result;
  }

  line = getLine(mark.buffer, lineStarts[foundLineNo], lineEnds[foundLineNo], mark.position, maxLineLength);
  result += common.repeat(' ', options.indent) + padStart((mark.line + 1).toString(), lineNoLength) +
    ' | ' + line.str + '\n';
  result += common.repeat('-', options.indent + lineNoLength + 3 + line.pos) + '^' + '\n';

  for (i = 1; i <= options.linesAfter; i++) {
    if (foundLineNo + i >= lineEnds.length) break;
    line = getLine(
      mark.buffer,
      lineStarts[foundLineNo + i],
      lineEnds[foundLineNo + i],
      mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]),
      maxLineLength
    );
    result += common.repeat(' ', options.indent) + padStart((mark.line + i + 1).toString(), lineNoLength) +
      ' | ' + line.str + '\n';
  }

  return result.replace(/\n$/, '');
}


var snippet = makeSnippet;

var TYPE_CONSTRUCTOR_OPTIONS = [
  'kind',
  'multi',
  'resolve',
  'construct',
  'instanceOf',
  'predicate',
  'represent',
  'representName',
  'defaultStyle',
  'styleAliases'
];

var YAML_NODE_KINDS = [
  'scalar',
  'sequence',
  'mapping'
];

function compileStyleAliases(map) {
  var result = {};

  if (map !== null) {
    Object.keys(map).forEach(function (style) {
      map[style].forEach(function (alias) {
        result[String(alias)] = style;
      });
    });
  }

  return result;
}

function Type$1(tag, options) {
  options = options || {};

  Object.keys(options).forEach(function (name) {
    if (TYPE_CONSTRUCTOR_OPTIONS.indexOf(name) === -1) {
      throw new exception('Unknown option "' + name + '" is met in definition of "' + tag + '" YAML type.');
    }
  });

  // TODO: Add tag format check.
  this.options       = options; // keep original options in case user wants to extend this type later
  this.tag           = tag;
  this.kind          = options['kind']          || null;
  this.resolve       = options['resolve']       || function () { return true; };
  this.construct     = options['construct']     || function (data) { return data; };
  this.instanceOf    = options['instanceOf']    || null;
  this.predicate     = options['predicate']     || null;
  this.represent     = options['represent']     || null;
  this.representName = options['representName'] || null;
  this.defaultStyle  = options['defaultStyle']  || null;
  this.multi         = options['multi']         || false;
  this.styleAliases  = compileStyleAliases(options['styleAliases'] || null);

  if (YAML_NODE_KINDS.indexOf(this.kind) === -1) {
    throw new exception('Unknown kind "' + this.kind + '" is specified for "' + tag + '" YAML type.');
  }
}

var type = Type$1;

/*eslint-disable max-len*/





function compileList(schema, name) {
  var result = [];

  schema[name].forEach(function (currentType) {
    var newIndex = result.length;

    result.forEach(function (previousType, previousIndex) {
      if (previousType.tag === currentType.tag &&
          previousType.kind === currentType.kind &&
          previousType.multi === currentType.multi) {

        newIndex = previousIndex;
      }
    });

    result[newIndex] = currentType;
  });

  return result;
}


function compileMap(/* lists... */) {
  var result = {
        scalar: {},
        sequence: {},
        mapping: {},
        fallback: {},
        multi: {
          scalar: [],
          sequence: [],
          mapping: [],
          fallback: []
        }
      }, index, length;

  function collectType(type) {
    if (type.multi) {
      result.multi[type.kind].push(type);
      result.multi['fallback'].push(type);
    } else {
      result[type.kind][type.tag] = result['fallback'][type.tag] = type;
    }
  }

  for (index = 0, length = arguments.length; index < length; index += 1) {
    arguments[index].forEach(collectType);
  }
  return result;
}


function Schema$1(definition) {
  return this.extend(definition);
}


Schema$1.prototype.extend = function extend(definition) {
  var implicit = [];
  var explicit = [];

  if (definition instanceof type) {
    // Schema.extend(type)
    explicit.push(definition);

  } else if (Array.isArray(definition)) {
    // Schema.extend([ type1, type2, ... ])
    explicit = explicit.concat(definition);

  } else if (definition && (Array.isArray(definition.implicit) || Array.isArray(definition.explicit))) {
    // Schema.extend({ explicit: [ type1, type2, ... ], implicit: [ type1, type2, ... ] })
    if (definition.implicit) implicit = implicit.concat(definition.implicit);
    if (definition.explicit) explicit = explicit.concat(definition.explicit);

  } else {
    throw new exception('Schema.extend argument should be a Type, [ Type ], ' +
      'or a schema definition ({ implicit: [...], explicit: [...] })');
  }

  implicit.forEach(function (type$1) {
    if (!(type$1 instanceof type)) {
      throw new exception('Specified list of YAML types (or a single Type object) contains a non-Type object.');
    }

    if (type$1.loadKind && type$1.loadKind !== 'scalar') {
      throw new exception('There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.');
    }

    if (type$1.multi) {
      throw new exception('There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.');
    }
  });

  explicit.forEach(function (type$1) {
    if (!(type$1 instanceof type)) {
      throw new exception('Specified list of YAML types (or a single Type object) contains a non-Type object.');
    }
  });

  var result = Object.create(Schema$1.prototype);

  result.implicit = (this.implicit || []).concat(implicit);
  result.explicit = (this.explicit || []).concat(explicit);

  result.compiledImplicit = compileList(result, 'implicit');
  result.compiledExplicit = compileList(result, 'explicit');
  result.compiledTypeMap  = compileMap(result.compiledImplicit, result.compiledExplicit);

  return result;
};


var schema = Schema$1;

var str = new type('tag:yaml.org,2002:str', {
  kind: 'scalar',
  construct: function (data) { return data !== null ? data : ''; }
});

var seq = new type('tag:yaml.org,2002:seq', {
  kind: 'sequence',
  construct: function (data) { return data !== null ? data : []; }
});

var map = new type('tag:yaml.org,2002:map', {
  kind: 'mapping',
  construct: function (data) { return data !== null ? data : {}; }
});

var failsafe = new schema({
  explicit: [
    str,
    seq,
    map
  ]
});

function resolveYamlNull(data) {
  if (data === null) return true;

  var max = data.length;

  return (max === 1 && data === '~') ||
         (max === 4 && (data === 'null' || data === 'Null' || data === 'NULL'));
}

function constructYamlNull() {
  return null;
}

function isNull(object) {
  return object === null;
}

var _null = new type('tag:yaml.org,2002:null', {
  kind: 'scalar',
  resolve: resolveYamlNull,
  construct: constructYamlNull,
  predicate: isNull,
  represent: {
    canonical: function () { return '~';    },
    lowercase: function () { return 'null'; },
    uppercase: function () { return 'NULL'; },
    camelcase: function () { return 'Null'; },
    empty:     function () { return '';     }
  },
  defaultStyle: 'lowercase'
});

function resolveYamlBoolean(data) {
  if (data === null) return false;

  var max = data.length;

  return (max === 4 && (data === 'true' || data === 'True' || data === 'TRUE')) ||
         (max === 5 && (data === 'false' || data === 'False' || data === 'FALSE'));
}

function constructYamlBoolean(data) {
  return data === 'true' ||
         data === 'True' ||
         data === 'TRUE';
}

function isBoolean(object) {
  return Object.prototype.toString.call(object) === '[object Boolean]';
}

var bool = new type('tag:yaml.org,2002:bool', {
  kind: 'scalar',
  resolve: resolveYamlBoolean,
  construct: constructYamlBoolean,
  predicate: isBoolean,
  represent: {
    lowercase: function (object) { return object ? 'true' : 'false'; },
    uppercase: function (object) { return object ? 'TRUE' : 'FALSE'; },
    camelcase: function (object) { return object ? 'True' : 'False'; }
  },
  defaultStyle: 'lowercase'
});

function isHexCode(c) {
  return ((0x30/* 0 */ <= c) && (c <= 0x39/* 9 */)) ||
         ((0x41/* A */ <= c) && (c <= 0x46/* F */)) ||
         ((0x61/* a */ <= c) && (c <= 0x66/* f */));
}

function isOctCode(c) {
  return ((0x30/* 0 */ <= c) && (c <= 0x37/* 7 */));
}

function isDecCode(c) {
  return ((0x30/* 0 */ <= c) && (c <= 0x39/* 9 */));
}

function resolveYamlInteger(data) {
  if (data === null) return false;

  var max = data.length,
      index = 0,
      hasDigits = false,
      ch;

  if (!max) return false;

  ch = data[index];

  // sign
  if (ch === '-' || ch === '+') {
    ch = data[++index];
  }

  if (ch === '0') {
    // 0
    if (index + 1 === max) return true;
    ch = data[++index];

    // base 2, base 8, base 16

    if (ch === 'b') {
      // base 2
      index++;

      for (; index < max; index++) {
        ch = data[index];
        if (ch === '_') continue;
        if (ch !== '0' && ch !== '1') return false;
        hasDigits = true;
      }
      return hasDigits && ch !== '_';
    }


    if (ch === 'x') {
      // base 16
      index++;

      for (; index < max; index++) {
        ch = data[index];
        if (ch === '_') continue;
        if (!isHexCode(data.charCodeAt(index))) return false;
        hasDigits = true;
      }
      return hasDigits && ch !== '_';
    }


    if (ch === 'o') {
      // base 8
      index++;

      for (; index < max; index++) {
        ch = data[index];
        if (ch === '_') continue;
        if (!isOctCode(data.charCodeAt(index))) return false;
        hasDigits = true;
      }
      return hasDigits && ch !== '_';
    }
  }

  // base 10 (except 0)

  // value should not start with `_`;
  if (ch === '_') return false;

  for (; index < max; index++) {
    ch = data[index];
    if (ch === '_') continue;
    if (!isDecCode(data.charCodeAt(index))) {
      return false;
    }
    hasDigits = true;
  }

  // Should have digits and should not end with `_`
  if (!hasDigits || ch === '_') return false;

  return true;
}

function constructYamlInteger(data) {
  var value = data, sign = 1, ch;

  if (value.indexOf('_') !== -1) {
    value = value.replace(/_/g, '');
  }

  ch = value[0];

  if (ch === '-' || ch === '+') {
    if (ch === '-') sign = -1;
    value = value.slice(1);
    ch = value[0];
  }

  if (value === '0') return 0;

  if (ch === '0') {
    if (value[1] === 'b') return sign * parseInt(value.slice(2), 2);
    if (value[1] === 'x') return sign * parseInt(value.slice(2), 16);
    if (value[1] === 'o') return sign * parseInt(value.slice(2), 8);
  }

  return sign * parseInt(value, 10);
}

function isInteger(object) {
  return (Object.prototype.toString.call(object)) === '[object Number]' &&
         (object % 1 === 0 && !common.isNegativeZero(object));
}

var int = new type('tag:yaml.org,2002:int', {
  kind: 'scalar',
  resolve: resolveYamlInteger,
  construct: constructYamlInteger,
  predicate: isInteger,
  represent: {
    binary:      function (obj) { return obj >= 0 ? '0b' + obj.toString(2) : '-0b' + obj.toString(2).slice(1); },
    octal:       function (obj) { return obj >= 0 ? '0o'  + obj.toString(8) : '-0o'  + obj.toString(8).slice(1); },
    decimal:     function (obj) { return obj.toString(10); },
    /* eslint-disable max-len */
    hexadecimal: function (obj) { return obj >= 0 ? '0x' + obj.toString(16).toUpperCase() :  '-0x' + obj.toString(16).toUpperCase().slice(1); }
  },
  defaultStyle: 'decimal',
  styleAliases: {
    binary:      [ 2,  'bin' ],
    octal:       [ 8,  'oct' ],
    decimal:     [ 10, 'dec' ],
    hexadecimal: [ 16, 'hex' ]
  }
});

var YAML_FLOAT_PATTERN = new RegExp(
  // 2.5e4, 2.5 and integers
  '^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?' +
  // .2e4, .2
  // special case, seems not from spec
  '|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?' +
  // .inf
  '|[-+]?\\.(?:inf|Inf|INF)' +
  // .nan
  '|\\.(?:nan|NaN|NAN))$');

function resolveYamlFloat(data) {
  if (data === null) return false;

  if (!YAML_FLOAT_PATTERN.test(data) ||
      // Quick hack to not allow integers end with `_`
      // Probably should update regexp & check speed
      data[data.length - 1] === '_') {
    return false;
  }

  return true;
}

function constructYamlFloat(data) {
  var value, sign;

  value  = data.replace(/_/g, '').toLowerCase();
  sign   = value[0] === '-' ? -1 : 1;

  if ('+-'.indexOf(value[0]) >= 0) {
    value = value.slice(1);
  }

  if (value === '.inf') {
    return (sign === 1) ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;

  } else if (value === '.nan') {
    return NaN;
  }
  return sign * parseFloat(value, 10);
}


var SCIENTIFIC_WITHOUT_DOT = /^[-+]?[0-9]+e/;

function representYamlFloat(object, style) {
  var res;

  if (isNaN(object)) {
    switch (style) {
      case 'lowercase': return '.nan';
      case 'uppercase': return '.NAN';
      case 'camelcase': return '.NaN';
    }
  } else if (Number.POSITIVE_INFINITY === object) {
    switch (style) {
      case 'lowercase': return '.inf';
      case 'uppercase': return '.INF';
      case 'camelcase': return '.Inf';
    }
  } else if (Number.NEGATIVE_INFINITY === object) {
    switch (style) {
      case 'lowercase': return '-.inf';
      case 'uppercase': return '-.INF';
      case 'camelcase': return '-.Inf';
    }
  } else if (common.isNegativeZero(object)) {
    return '-0.0';
  }

  res = object.toString(10);

  // JS stringifier can build scientific format without dots: 5e-100,
  // while YAML requres dot: 5.e-100. Fix it with simple hack

  return SCIENTIFIC_WITHOUT_DOT.test(res) ? res.replace('e', '.e') : res;
}

function isFloat(object) {
  return (Object.prototype.toString.call(object) === '[object Number]') &&
         (object % 1 !== 0 || common.isNegativeZero(object));
}

var float = new type('tag:yaml.org,2002:float', {
  kind: 'scalar',
  resolve: resolveYamlFloat,
  construct: constructYamlFloat,
  predicate: isFloat,
  represent: representYamlFloat,
  defaultStyle: 'lowercase'
});

var json = failsafe.extend({
  implicit: [
    _null,
    bool,
    int,
    float
  ]
});

var core = json;

var YAML_DATE_REGEXP = new RegExp(
  '^([0-9][0-9][0-9][0-9])'          + // [1] year
  '-([0-9][0-9])'                    + // [2] month
  '-([0-9][0-9])$');                   // [3] day

var YAML_TIMESTAMP_REGEXP = new RegExp(
  '^([0-9][0-9][0-9][0-9])'          + // [1] year
  '-([0-9][0-9]?)'                   + // [2] month
  '-([0-9][0-9]?)'                   + // [3] day
  '(?:[Tt]|[ \\t]+)'                 + // ...
  '([0-9][0-9]?)'                    + // [4] hour
  ':([0-9][0-9])'                    + // [5] minute
  ':([0-9][0-9])'                    + // [6] second
  '(?:\\.([0-9]*))?'                 + // [7] fraction
  '(?:[ \\t]*(Z|([-+])([0-9][0-9]?)' + // [8] tz [9] tz_sign [10] tz_hour
  '(?::([0-9][0-9]))?))?$');           // [11] tz_minute

function resolveYamlTimestamp(data) {
  if (data === null) return false;
  if (YAML_DATE_REGEXP.exec(data) !== null) return true;
  if (YAML_TIMESTAMP_REGEXP.exec(data) !== null) return true;
  return false;
}

function constructYamlTimestamp(data) {
  var match, year, month, day, hour, minute, second, fraction = 0,
      delta = null, tz_hour, tz_minute, date;

  match = YAML_DATE_REGEXP.exec(data);
  if (match === null) match = YAML_TIMESTAMP_REGEXP.exec(data);

  if (match === null) throw new Error('Date resolve error');

  // match: [1] year [2] month [3] day

  year = +(match[1]);
  month = +(match[2]) - 1; // JS month starts with 0
  day = +(match[3]);

  if (!match[4]) { // no hour
    return new Date(Date.UTC(year, month, day));
  }

  // match: [4] hour [5] minute [6] second [7] fraction

  hour = +(match[4]);
  minute = +(match[5]);
  second = +(match[6]);

  if (match[7]) {
    fraction = match[7].slice(0, 3);
    while (fraction.length < 3) { // milli-seconds
      fraction += '0';
    }
    fraction = +fraction;
  }

  // match: [8] tz [9] tz_sign [10] tz_hour [11] tz_minute

  if (match[9]) {
    tz_hour = +(match[10]);
    tz_minute = +(match[11] || 0);
    delta = (tz_hour * 60 + tz_minute) * 60000; // delta in mili-seconds
    if (match[9] === '-') delta = -delta;
  }

  date = new Date(Date.UTC(year, month, day, hour, minute, second, fraction));

  if (delta) date.setTime(date.getTime() - delta);

  return date;
}

function representYamlTimestamp(object /*, style*/) {
  return object.toISOString();
}

var timestamp = new type('tag:yaml.org,2002:timestamp', {
  kind: 'scalar',
  resolve: resolveYamlTimestamp,
  construct: constructYamlTimestamp,
  instanceOf: Date,
  represent: representYamlTimestamp
});

function resolveYamlMerge(data) {
  return data === '<<' || data === null;
}

var merge = new type('tag:yaml.org,2002:merge', {
  kind: 'scalar',
  resolve: resolveYamlMerge
});

/*eslint-disable no-bitwise*/





// [ 64, 65, 66 ] -> [ padding, CR, LF ]
var BASE64_MAP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r';


function resolveYamlBinary(data) {
  if (data === null) return false;

  var code, idx, bitlen = 0, max = data.length, map = BASE64_MAP;

  // Convert one by one.
  for (idx = 0; idx < max; idx++) {
    code = map.indexOf(data.charAt(idx));

    // Skip CR/LF
    if (code > 64) continue;

    // Fail on illegal characters
    if (code < 0) return false;

    bitlen += 6;
  }

  // If there are any bits left, source was corrupted
  return (bitlen % 8) === 0;
}

function constructYamlBinary(data) {
  var idx, tailbits,
      input = data.replace(/[\r\n=]/g, ''), // remove CR/LF & padding to simplify scan
      max = input.length,
      map = BASE64_MAP,
      bits = 0,
      result = [];

  // Collect by 6*4 bits (3 bytes)

  for (idx = 0; idx < max; idx++) {
    if ((idx % 4 === 0) && idx) {
      result.push((bits >> 16) & 0xFF);
      result.push((bits >> 8) & 0xFF);
      result.push(bits & 0xFF);
    }

    bits = (bits << 6) | map.indexOf(input.charAt(idx));
  }

  // Dump tail

  tailbits = (max % 4) * 6;

  if (tailbits === 0) {
    result.push((bits >> 16) & 0xFF);
    result.push((bits >> 8) & 0xFF);
    result.push(bits & 0xFF);
  } else if (tailbits === 18) {
    result.push((bits >> 10) & 0xFF);
    result.push((bits >> 2) & 0xFF);
  } else if (tailbits === 12) {
    result.push((bits >> 4) & 0xFF);
  }

  return new Uint8Array(result);
}

function representYamlBinary(object /*, style*/) {
  var result = '', bits = 0, idx, tail,
      max = object.length,
      map = BASE64_MAP;

  // Convert every three bytes to 4 ASCII characters.

  for (idx = 0; idx < max; idx++) {
    if ((idx % 3 === 0) && idx) {
      result += map[(bits >> 18) & 0x3F];
      result += map[(bits >> 12) & 0x3F];
      result += map[(bits >> 6) & 0x3F];
      result += map[bits & 0x3F];
    }

    bits = (bits << 8) + object[idx];
  }

  // Dump tail

  tail = max % 3;

  if (tail === 0) {
    result += map[(bits >> 18) & 0x3F];
    result += map[(bits >> 12) & 0x3F];
    result += map[(bits >> 6) & 0x3F];
    result += map[bits & 0x3F];
  } else if (tail === 2) {
    result += map[(bits >> 10) & 0x3F];
    result += map[(bits >> 4) & 0x3F];
    result += map[(bits << 2) & 0x3F];
    result += map[64];
  } else if (tail === 1) {
    result += map[(bits >> 2) & 0x3F];
    result += map[(bits << 4) & 0x3F];
    result += map[64];
    result += map[64];
  }

  return result;
}

function isBinary(obj) {
  return Object.prototype.toString.call(obj) ===  '[object Uint8Array]';
}

var binary = new type('tag:yaml.org,2002:binary', {
  kind: 'scalar',
  resolve: resolveYamlBinary,
  construct: constructYamlBinary,
  predicate: isBinary,
  represent: representYamlBinary
});

var _hasOwnProperty$3 = Object.prototype.hasOwnProperty;
var _toString$2       = Object.prototype.toString;

function resolveYamlOmap(data) {
  if (data === null) return true;

  var objectKeys = [], index, length, pair, pairKey, pairHasKey,
      object = data;

  for (index = 0, length = object.length; index < length; index += 1) {
    pair = object[index];
    pairHasKey = false;

    if (_toString$2.call(pair) !== '[object Object]') return false;

    for (pairKey in pair) {
      if (_hasOwnProperty$3.call(pair, pairKey)) {
        if (!pairHasKey) pairHasKey = true;
        else return false;
      }
    }

    if (!pairHasKey) return false;

    if (objectKeys.indexOf(pairKey) === -1) objectKeys.push(pairKey);
    else return false;
  }

  return true;
}

function constructYamlOmap(data) {
  return data !== null ? data : [];
}

var omap = new type('tag:yaml.org,2002:omap', {
  kind: 'sequence',
  resolve: resolveYamlOmap,
  construct: constructYamlOmap
});

var _toString$1 = Object.prototype.toString;

function resolveYamlPairs(data) {
  if (data === null) return true;

  var index, length, pair, keys, result,
      object = data;

  result = new Array(object.length);

  for (index = 0, length = object.length; index < length; index += 1) {
    pair = object[index];

    if (_toString$1.call(pair) !== '[object Object]') return false;

    keys = Object.keys(pair);

    if (keys.length !== 1) return false;

    result[index] = [ keys[0], pair[keys[0]] ];
  }

  return true;
}

function constructYamlPairs(data) {
  if (data === null) return [];

  var index, length, pair, keys, result,
      object = data;

  result = new Array(object.length);

  for (index = 0, length = object.length; index < length; index += 1) {
    pair = object[index];

    keys = Object.keys(pair);

    result[index] = [ keys[0], pair[keys[0]] ];
  }

  return result;
}

var pairs = new type('tag:yaml.org,2002:pairs', {
  kind: 'sequence',
  resolve: resolveYamlPairs,
  construct: constructYamlPairs
});

var _hasOwnProperty$2 = Object.prototype.hasOwnProperty;

function resolveYamlSet(data) {
  if (data === null) return true;

  var key, object = data;

  for (key in object) {
    if (_hasOwnProperty$2.call(object, key)) {
      if (object[key] !== null) return false;
    }
  }

  return true;
}

function constructYamlSet(data) {
  return data !== null ? data : {};
}

var set = new type('tag:yaml.org,2002:set', {
  kind: 'mapping',
  resolve: resolveYamlSet,
  construct: constructYamlSet
});

var _default = core.extend({
  implicit: [
    timestamp,
    merge
  ],
  explicit: [
    binary,
    omap,
    pairs,
    set
  ]
});

/*eslint-disable max-len,no-use-before-define*/







var _hasOwnProperty$1 = Object.prototype.hasOwnProperty;


var CONTEXT_FLOW_IN   = 1;
var CONTEXT_FLOW_OUT  = 2;
var CONTEXT_BLOCK_IN  = 3;
var CONTEXT_BLOCK_OUT = 4;


var CHOMPING_CLIP  = 1;
var CHOMPING_STRIP = 2;
var CHOMPING_KEEP  = 3;


var PATTERN_NON_PRINTABLE         = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
var PATTERN_NON_ASCII_LINE_BREAKS = /[\x85\u2028\u2029]/;
var PATTERN_FLOW_INDICATORS       = /[,\[\]\{\}]/;
var PATTERN_TAG_HANDLE            = /^(?:!|!!|![a-z\-]+!)$/i;
var PATTERN_TAG_URI               = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;


function _class(obj) { return Object.prototype.toString.call(obj); }

function is_EOL(c) {
  return (c === 0x0A/* LF */) || (c === 0x0D/* CR */);
}

function is_WHITE_SPACE(c) {
  return (c === 0x09/* Tab */) || (c === 0x20/* Space */);
}

function is_WS_OR_EOL(c) {
  return (c === 0x09/* Tab */) ||
         (c === 0x20/* Space */) ||
         (c === 0x0A/* LF */) ||
         (c === 0x0D/* CR */);
}

function is_FLOW_INDICATOR(c) {
  return c === 0x2C/* , */ ||
         c === 0x5B/* [ */ ||
         c === 0x5D/* ] */ ||
         c === 0x7B/* { */ ||
         c === 0x7D/* } */;
}

function fromHexCode(c) {
  var lc;

  if ((0x30/* 0 */ <= c) && (c <= 0x39/* 9 */)) {
    return c - 0x30;
  }

  /*eslint-disable no-bitwise*/
  lc = c | 0x20;

  if ((0x61/* a */ <= lc) && (lc <= 0x66/* f */)) {
    return lc - 0x61 + 10;
  }

  return -1;
}

function escapedHexLen(c) {
  if (c === 0x78/* x */) { return 2; }
  if (c === 0x75/* u */) { return 4; }
  if (c === 0x55/* U */) { return 8; }
  return 0;
}

function fromDecimalCode(c) {
  if ((0x30/* 0 */ <= c) && (c <= 0x39/* 9 */)) {
    return c - 0x30;
  }

  return -1;
}

function simpleEscapeSequence(c) {
  /* eslint-disable indent */
  return (c === 0x30/* 0 */) ? '\x00' :
        (c === 0x61/* a */) ? '\x07' :
        (c === 0x62/* b */) ? '\x08' :
        (c === 0x74/* t */) ? '\x09' :
        (c === 0x09/* Tab */) ? '\x09' :
        (c === 0x6E/* n */) ? '\x0A' :
        (c === 0x76/* v */) ? '\x0B' :
        (c === 0x66/* f */) ? '\x0C' :
        (c === 0x72/* r */) ? '\x0D' :
        (c === 0x65/* e */) ? '\x1B' :
        (c === 0x20/* Space */) ? ' ' :
        (c === 0x22/* " */) ? '\x22' :
        (c === 0x2F/* / */) ? '/' :
        (c === 0x5C/* \ */) ? '\x5C' :
        (c === 0x4E/* N */) ? '\x85' :
        (c === 0x5F/* _ */) ? '\xA0' :
        (c === 0x4C/* L */) ? '\u2028' :
        (c === 0x50/* P */) ? '\u2029' : '';
}

function charFromCodepoint(c) {
  if (c <= 0xFFFF) {
    return String.fromCharCode(c);
  }
  // Encode UTF-16 surrogate pair
  // https://en.wikipedia.org/wiki/UTF-16#Code_points_U.2B010000_to_U.2B10FFFF
  return String.fromCharCode(
    ((c - 0x010000) >> 10) + 0xD800,
    ((c - 0x010000) & 0x03FF) + 0xDC00
  );
}

var simpleEscapeCheck = new Array(256); // integer, for fast access
var simpleEscapeMap = new Array(256);
for (var i = 0; i < 256; i++) {
  simpleEscapeCheck[i] = simpleEscapeSequence(i) ? 1 : 0;
  simpleEscapeMap[i] = simpleEscapeSequence(i);
}


function State$1(input, options) {
  this.input = input;

  this.filename  = options['filename']  || null;
  this.schema    = options['schema']    || _default;
  this.onWarning = options['onWarning'] || null;
  // (Hidden) Remove? makes the loader to expect YAML 1.1 documents
  // if such documents have no explicit %YAML directive
  this.legacy    = options['legacy']    || false;

  this.json      = options['json']      || false;
  this.listener  = options['listener']  || null;

  this.implicitTypes = this.schema.compiledImplicit;
  this.typeMap       = this.schema.compiledTypeMap;

  this.length     = input.length;
  this.position   = 0;
  this.line       = 0;
  this.lineStart  = 0;
  this.lineIndent = 0;

  // position of first leading tab in the current line,
  // used to make sure there are no tabs in the indentation
  this.firstTabInLine = -1;

  this.documents = [];

  /*
  this.version;
  this.checkLineBreaks;
  this.tagMap;
  this.anchorMap;
  this.tag;
  this.anchor;
  this.kind;
  this.result;*/

}


function generateError(state, message) {
  var mark = {
    name:     state.filename,
    buffer:   state.input.slice(0, -1), // omit trailing \0
    position: state.position,
    line:     state.line,
    column:   state.position - state.lineStart
  };

  mark.snippet = snippet(mark);

  return new exception(message, mark);
}

function throwError(state, message) {
  throw generateError(state, message);
}

function throwWarning(state, message) {
  if (state.onWarning) {
    state.onWarning.call(null, generateError(state, message));
  }
}


var directiveHandlers = {

  YAML: function handleYamlDirective(state, name, args) {

    var match, major, minor;

    if (state.version !== null) {
      throwError(state, 'duplication of %YAML directive');
    }

    if (args.length !== 1) {
      throwError(state, 'YAML directive accepts exactly one argument');
    }

    match = /^([0-9]+)\.([0-9]+)$/.exec(args[0]);

    if (match === null) {
      throwError(state, 'ill-formed argument of the YAML directive');
    }

    major = parseInt(match[1], 10);
    minor = parseInt(match[2], 10);

    if (major !== 1) {
      throwError(state, 'unacceptable YAML version of the document');
    }

    state.version = args[0];
    state.checkLineBreaks = (minor < 2);

    if (minor !== 1 && minor !== 2) {
      throwWarning(state, 'unsupported YAML version of the document');
    }
  },

  TAG: function handleTagDirective(state, name, args) {

    var handle, prefix;

    if (args.length !== 2) {
      throwError(state, 'TAG directive accepts exactly two arguments');
    }

    handle = args[0];
    prefix = args[1];

    if (!PATTERN_TAG_HANDLE.test(handle)) {
      throwError(state, 'ill-formed tag handle (first argument) of the TAG directive');
    }

    if (_hasOwnProperty$1.call(state.tagMap, handle)) {
      throwError(state, 'there is a previously declared suffix for "' + handle + '" tag handle');
    }

    if (!PATTERN_TAG_URI.test(prefix)) {
      throwError(state, 'ill-formed tag prefix (second argument) of the TAG directive');
    }

    try {
      prefix = decodeURIComponent(prefix);
    } catch (err) {
      throwError(state, 'tag prefix is malformed: ' + prefix);
    }

    state.tagMap[handle] = prefix;
  }
};


function captureSegment(state, start, end, checkJson) {
  var _position, _length, _character, _result;

  if (start < end) {
    _result = state.input.slice(start, end);

    if (checkJson) {
      for (_position = 0, _length = _result.length; _position < _length; _position += 1) {
        _character = _result.charCodeAt(_position);
        if (!(_character === 0x09 ||
              (0x20 <= _character && _character <= 0x10FFFF))) {
          throwError(state, 'expected valid JSON character');
        }
      }
    } else if (PATTERN_NON_PRINTABLE.test(_result)) {
      throwError(state, 'the stream contains non-printable characters');
    }

    state.result += _result;
  }
}

function mergeMappings(state, destination, source, overridableKeys) {
  var sourceKeys, key, index, quantity;

  if (!common.isObject(source)) {
    throwError(state, 'cannot merge mappings; the provided source object is unacceptable');
  }

  sourceKeys = Object.keys(source);

  for (index = 0, quantity = sourceKeys.length; index < quantity; index += 1) {
    key = sourceKeys[index];

    if (!_hasOwnProperty$1.call(destination, key)) {
      destination[key] = source[key];
      overridableKeys[key] = true;
    }
  }
}

function storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, valueNode,
  startLine, startLineStart, startPos) {

  var index, quantity;

  // The output is a plain object here, so keys can only be strings.
  // We need to convert keyNode to a string, but doing so can hang the process
  // (deeply nested arrays that explode exponentially using aliases).
  if (Array.isArray(keyNode)) {
    keyNode = Array.prototype.slice.call(keyNode);

    for (index = 0, quantity = keyNode.length; index < quantity; index += 1) {
      if (Array.isArray(keyNode[index])) {
        throwError(state, 'nested arrays are not supported inside keys');
      }

      if (typeof keyNode === 'object' && _class(keyNode[index]) === '[object Object]') {
        keyNode[index] = '[object Object]';
      }
    }
  }

  // Avoid code execution in load() via toString property
  // (still use its own toString for arrays, timestamps,
  // and whatever user schema extensions happen to have @@toStringTag)
  if (typeof keyNode === 'object' && _class(keyNode) === '[object Object]') {
    keyNode = '[object Object]';
  }


  keyNode = String(keyNode);

  if (_result === null) {
    _result = {};
  }

  if (keyTag === 'tag:yaml.org,2002:merge') {
    if (Array.isArray(valueNode)) {
      for (index = 0, quantity = valueNode.length; index < quantity; index += 1) {
        mergeMappings(state, _result, valueNode[index], overridableKeys);
      }
    } else {
      mergeMappings(state, _result, valueNode, overridableKeys);
    }
  } else {
    if (!state.json &&
        !_hasOwnProperty$1.call(overridableKeys, keyNode) &&
        _hasOwnProperty$1.call(_result, keyNode)) {
      state.line = startLine || state.line;
      state.lineStart = startLineStart || state.lineStart;
      state.position = startPos || state.position;
      throwError(state, 'duplicated mapping key');
    }

    // used for this specific key only because Object.defineProperty is slow
    if (keyNode === '__proto__') {
      Object.defineProperty(_result, keyNode, {
        configurable: true,
        enumerable: true,
        writable: true,
        value: valueNode
      });
    } else {
      _result[keyNode] = valueNode;
    }
    delete overridableKeys[keyNode];
  }

  return _result;
}

function readLineBreak(state) {
  var ch;

  ch = state.input.charCodeAt(state.position);

  if (ch === 0x0A/* LF */) {
    state.position++;
  } else if (ch === 0x0D/* CR */) {
    state.position++;
    if (state.input.charCodeAt(state.position) === 0x0A/* LF */) {
      state.position++;
    }
  } else {
    throwError(state, 'a line break is expected');
  }

  state.line += 1;
  state.lineStart = state.position;
  state.firstTabInLine = -1;
}

function skipSeparationSpace(state, allowComments, checkIndent) {
  var lineBreaks = 0,
      ch = state.input.charCodeAt(state.position);

  while (ch !== 0) {
    while (is_WHITE_SPACE(ch)) {
      if (ch === 0x09/* Tab */ && state.firstTabInLine === -1) {
        state.firstTabInLine = state.position;
      }
      ch = state.input.charCodeAt(++state.position);
    }

    if (allowComments && ch === 0x23/* # */) {
      do {
        ch = state.input.charCodeAt(++state.position);
      } while (ch !== 0x0A/* LF */ && ch !== 0x0D/* CR */ && ch !== 0);
    }

    if (is_EOL(ch)) {
      readLineBreak(state);

      ch = state.input.charCodeAt(state.position);
      lineBreaks++;
      state.lineIndent = 0;

      while (ch === 0x20/* Space */) {
        state.lineIndent++;
        ch = state.input.charCodeAt(++state.position);
      }
    } else {
      break;
    }
  }

  if (checkIndent !== -1 && lineBreaks !== 0 && state.lineIndent < checkIndent) {
    throwWarning(state, 'deficient indentation');
  }

  return lineBreaks;
}

function testDocumentSeparator(state) {
  var _position = state.position,
      ch;

  ch = state.input.charCodeAt(_position);

  // Condition state.position === state.lineStart is tested
  // in parent on each call, for efficiency. No needs to test here again.
  if ((ch === 0x2D/* - */ || ch === 0x2E/* . */) &&
      ch === state.input.charCodeAt(_position + 1) &&
      ch === state.input.charCodeAt(_position + 2)) {

    _position += 3;

    ch = state.input.charCodeAt(_position);

    if (ch === 0 || is_WS_OR_EOL(ch)) {
      return true;
    }
  }

  return false;
}

function writeFoldedLines(state, count) {
  if (count === 1) {
    state.result += ' ';
  } else if (count > 1) {
    state.result += common.repeat('\n', count - 1);
  }
}


function readPlainScalar(state, nodeIndent, withinFlowCollection) {
  var preceding,
      following,
      captureStart,
      captureEnd,
      hasPendingContent,
      _line,
      _lineStart,
      _lineIndent,
      _kind = state.kind,
      _result = state.result,
      ch;

  ch = state.input.charCodeAt(state.position);

  if (is_WS_OR_EOL(ch)      ||
      is_FLOW_INDICATOR(ch) ||
      ch === 0x23/* # */    ||
      ch === 0x26/* & */    ||
      ch === 0x2A/* * */    ||
      ch === 0x21/* ! */    ||
      ch === 0x7C/* | */    ||
      ch === 0x3E/* > */    ||
      ch === 0x27/* ' */    ||
      ch === 0x22/* " */    ||
      ch === 0x25/* % */    ||
      ch === 0x40/* @ */    ||
      ch === 0x60/* ` */) {
    return false;
  }

  if (ch === 0x3F/* ? */ || ch === 0x2D/* - */) {
    following = state.input.charCodeAt(state.position + 1);

    if (is_WS_OR_EOL(following) ||
        withinFlowCollection && is_FLOW_INDICATOR(following)) {
      return false;
    }
  }

  state.kind = 'scalar';
  state.result = '';
  captureStart = captureEnd = state.position;
  hasPendingContent = false;

  while (ch !== 0) {
    if (ch === 0x3A/* : */) {
      following = state.input.charCodeAt(state.position + 1);

      if (is_WS_OR_EOL(following) ||
          withinFlowCollection && is_FLOW_INDICATOR(following)) {
        break;
      }

    } else if (ch === 0x23/* # */) {
      preceding = state.input.charCodeAt(state.position - 1);

      if (is_WS_OR_EOL(preceding)) {
        break;
      }

    } else if ((state.position === state.lineStart && testDocumentSeparator(state)) ||
               withinFlowCollection && is_FLOW_INDICATOR(ch)) {
      break;

    } else if (is_EOL(ch)) {
      _line = state.line;
      _lineStart = state.lineStart;
      _lineIndent = state.lineIndent;
      skipSeparationSpace(state, false, -1);

      if (state.lineIndent >= nodeIndent) {
        hasPendingContent = true;
        ch = state.input.charCodeAt(state.position);
        continue;
      } else {
        state.position = captureEnd;
        state.line = _line;
        state.lineStart = _lineStart;
        state.lineIndent = _lineIndent;
        break;
      }
    }

    if (hasPendingContent) {
      captureSegment(state, captureStart, captureEnd, false);
      writeFoldedLines(state, state.line - _line);
      captureStart = captureEnd = state.position;
      hasPendingContent = false;
    }

    if (!is_WHITE_SPACE(ch)) {
      captureEnd = state.position + 1;
    }

    ch = state.input.charCodeAt(++state.position);
  }

  captureSegment(state, captureStart, captureEnd, false);

  if (state.result) {
    return true;
  }

  state.kind = _kind;
  state.result = _result;
  return false;
}

function readSingleQuotedScalar(state, nodeIndent) {
  var ch,
      captureStart, captureEnd;

  ch = state.input.charCodeAt(state.position);

  if (ch !== 0x27/* ' */) {
    return false;
  }

  state.kind = 'scalar';
  state.result = '';
  state.position++;
  captureStart = captureEnd = state.position;

  while ((ch = state.input.charCodeAt(state.position)) !== 0) {
    if (ch === 0x27/* ' */) {
      captureSegment(state, captureStart, state.position, true);
      ch = state.input.charCodeAt(++state.position);

      if (ch === 0x27/* ' */) {
        captureStart = state.position;
        state.position++;
        captureEnd = state.position;
      } else {
        return true;
      }

    } else if (is_EOL(ch)) {
      captureSegment(state, captureStart, captureEnd, true);
      writeFoldedLines(state, skipSeparationSpace(state, false, nodeIndent));
      captureStart = captureEnd = state.position;

    } else if (state.position === state.lineStart && testDocumentSeparator(state)) {
      throwError(state, 'unexpected end of the document within a single quoted scalar');

    } else {
      state.position++;
      captureEnd = state.position;
    }
  }

  throwError(state, 'unexpected end of the stream within a single quoted scalar');
}

function readDoubleQuotedScalar(state, nodeIndent) {
  var captureStart,
      captureEnd,
      hexLength,
      hexResult,
      tmp,
      ch;

  ch = state.input.charCodeAt(state.position);

  if (ch !== 0x22/* " */) {
    return false;
  }

  state.kind = 'scalar';
  state.result = '';
  state.position++;
  captureStart = captureEnd = state.position;

  while ((ch = state.input.charCodeAt(state.position)) !== 0) {
    if (ch === 0x22/* " */) {
      captureSegment(state, captureStart, state.position, true);
      state.position++;
      return true;

    } else if (ch === 0x5C/* \ */) {
      captureSegment(state, captureStart, state.position, true);
      ch = state.input.charCodeAt(++state.position);

      if (is_EOL(ch)) {
        skipSeparationSpace(state, false, nodeIndent);

        // TODO: rework to inline fn with no type cast?
      } else if (ch < 256 && simpleEscapeCheck[ch]) {
        state.result += simpleEscapeMap[ch];
        state.position++;

      } else if ((tmp = escapedHexLen(ch)) > 0) {
        hexLength = tmp;
        hexResult = 0;

        for (; hexLength > 0; hexLength--) {
          ch = state.input.charCodeAt(++state.position);

          if ((tmp = fromHexCode(ch)) >= 0) {
            hexResult = (hexResult << 4) + tmp;

          } else {
            throwError(state, 'expected hexadecimal character');
          }
        }

        state.result += charFromCodepoint(hexResult);

        state.position++;

      } else {
        throwError(state, 'unknown escape sequence');
      }

      captureStart = captureEnd = state.position;

    } else if (is_EOL(ch)) {
      captureSegment(state, captureStart, captureEnd, true);
      writeFoldedLines(state, skipSeparationSpace(state, false, nodeIndent));
      captureStart = captureEnd = state.position;

    } else if (state.position === state.lineStart && testDocumentSeparator(state)) {
      throwError(state, 'unexpected end of the document within a double quoted scalar');

    } else {
      state.position++;
      captureEnd = state.position;
    }
  }

  throwError(state, 'unexpected end of the stream within a double quoted scalar');
}

function readFlowCollection(state, nodeIndent) {
  var readNext = true,
      _line,
      _lineStart,
      _pos,
      _tag     = state.tag,
      _result,
      _anchor  = state.anchor,
      following,
      terminator,
      isPair,
      isExplicitPair,
      isMapping,
      overridableKeys = Object.create(null),
      keyNode,
      keyTag,
      valueNode,
      ch;

  ch = state.input.charCodeAt(state.position);

  if (ch === 0x5B/* [ */) {
    terminator = 0x5D;/* ] */
    isMapping = false;
    _result = [];
  } else if (ch === 0x7B/* { */) {
    terminator = 0x7D;/* } */
    isMapping = true;
    _result = {};
  } else {
    return false;
  }

  if (state.anchor !== null) {
    state.anchorMap[state.anchor] = _result;
  }

  ch = state.input.charCodeAt(++state.position);

  while (ch !== 0) {
    skipSeparationSpace(state, true, nodeIndent);

    ch = state.input.charCodeAt(state.position);

    if (ch === terminator) {
      state.position++;
      state.tag = _tag;
      state.anchor = _anchor;
      state.kind = isMapping ? 'mapping' : 'sequence';
      state.result = _result;
      return true;
    } else if (!readNext) {
      throwError(state, 'missed comma between flow collection entries');
    } else if (ch === 0x2C/* , */) {
      // "flow collection entries can never be completely empty", as per YAML 1.2, section 7.4
      throwError(state, "expected the node content, but found ','");
    }

    keyTag = keyNode = valueNode = null;
    isPair = isExplicitPair = false;

    if (ch === 0x3F/* ? */) {
      following = state.input.charCodeAt(state.position + 1);

      if (is_WS_OR_EOL(following)) {
        isPair = isExplicitPair = true;
        state.position++;
        skipSeparationSpace(state, true, nodeIndent);
      }
    }

    _line = state.line; // Save the current line.
    _lineStart = state.lineStart;
    _pos = state.position;
    composeNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
    keyTag = state.tag;
    keyNode = state.result;
    skipSeparationSpace(state, true, nodeIndent);

    ch = state.input.charCodeAt(state.position);

    if ((isExplicitPair || state.line === _line) && ch === 0x3A/* : */) {
      isPair = true;
      ch = state.input.charCodeAt(++state.position);
      skipSeparationSpace(state, true, nodeIndent);
      composeNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
      valueNode = state.result;
    }

    if (isMapping) {
      storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, valueNode, _line, _lineStart, _pos);
    } else if (isPair) {
      _result.push(storeMappingPair(state, null, overridableKeys, keyTag, keyNode, valueNode, _line, _lineStart, _pos));
    } else {
      _result.push(keyNode);
    }

    skipSeparationSpace(state, true, nodeIndent);

    ch = state.input.charCodeAt(state.position);

    if (ch === 0x2C/* , */) {
      readNext = true;
      ch = state.input.charCodeAt(++state.position);
    } else {
      readNext = false;
    }
  }

  throwError(state, 'unexpected end of the stream within a flow collection');
}

function readBlockScalar(state, nodeIndent) {
  var captureStart,
      folding,
      chomping       = CHOMPING_CLIP,
      didReadContent = false,
      detectedIndent = false,
      textIndent     = nodeIndent,
      emptyLines     = 0,
      atMoreIndented = false,
      tmp,
      ch;

  ch = state.input.charCodeAt(state.position);

  if (ch === 0x7C/* | */) {
    folding = false;
  } else if (ch === 0x3E/* > */) {
    folding = true;
  } else {
    return false;
  }

  state.kind = 'scalar';
  state.result = '';

  while (ch !== 0) {
    ch = state.input.charCodeAt(++state.position);

    if (ch === 0x2B/* + */ || ch === 0x2D/* - */) {
      if (CHOMPING_CLIP === chomping) {
        chomping = (ch === 0x2B/* + */) ? CHOMPING_KEEP : CHOMPING_STRIP;
      } else {
        throwError(state, 'repeat of a chomping mode identifier');
      }

    } else if ((tmp = fromDecimalCode(ch)) >= 0) {
      if (tmp === 0) {
        throwError(state, 'bad explicit indentation width of a block scalar; it cannot be less than one');
      } else if (!detectedIndent) {
        textIndent = nodeIndent + tmp - 1;
        detectedIndent = true;
      } else {
        throwError(state, 'repeat of an indentation width identifier');
      }

    } else {
      break;
    }
  }

  if (is_WHITE_SPACE(ch)) {
    do { ch = state.input.charCodeAt(++state.position); }
    while (is_WHITE_SPACE(ch));

    if (ch === 0x23/* # */) {
      do { ch = state.input.charCodeAt(++state.position); }
      while (!is_EOL(ch) && (ch !== 0));
    }
  }

  while (ch !== 0) {
    readLineBreak(state);
    state.lineIndent = 0;

    ch = state.input.charCodeAt(state.position);

    while ((!detectedIndent || state.lineIndent < textIndent) &&
           (ch === 0x20/* Space */)) {
      state.lineIndent++;
      ch = state.input.charCodeAt(++state.position);
    }

    if (!detectedIndent && state.lineIndent > textIndent) {
      textIndent = state.lineIndent;
    }

    if (is_EOL(ch)) {
      emptyLines++;
      continue;
    }

    // End of the scalar.
    if (state.lineIndent < textIndent) {

      // Perform the chomping.
      if (chomping === CHOMPING_KEEP) {
        state.result += common.repeat('\n', didReadContent ? 1 + emptyLines : emptyLines);
      } else if (chomping === CHOMPING_CLIP) {
        if (didReadContent) { // i.e. only if the scalar is not empty.
          state.result += '\n';
        }
      }

      // Break this `while` cycle and go to the funciton's epilogue.
      break;
    }

    // Folded style: use fancy rules to handle line breaks.
    if (folding) {

      // Lines starting with white space characters (more-indented lines) are not folded.
      if (is_WHITE_SPACE(ch)) {
        atMoreIndented = true;
        // except for the first content line (cf. Example 8.1)
        state.result += common.repeat('\n', didReadContent ? 1 + emptyLines : emptyLines);

      // End of more-indented block.
      } else if (atMoreIndented) {
        atMoreIndented = false;
        state.result += common.repeat('\n', emptyLines + 1);

      // Just one line break - perceive as the same line.
      } else if (emptyLines === 0) {
        if (didReadContent) { // i.e. only if we have already read some scalar content.
          state.result += ' ';
        }

      // Several line breaks - perceive as different lines.
      } else {
        state.result += common.repeat('\n', emptyLines);
      }

    // Literal style: just add exact number of line breaks between content lines.
    } else {
      // Keep all line breaks except the header line break.
      state.result += common.repeat('\n', didReadContent ? 1 + emptyLines : emptyLines);
    }

    didReadContent = true;
    detectedIndent = true;
    emptyLines = 0;
    captureStart = state.position;

    while (!is_EOL(ch) && (ch !== 0)) {
      ch = state.input.charCodeAt(++state.position);
    }

    captureSegment(state, captureStart, state.position, false);
  }

  return true;
}

function readBlockSequence(state, nodeIndent) {
  var _line,
      _tag      = state.tag,
      _anchor   = state.anchor,
      _result   = [],
      following,
      detected  = false,
      ch;

  // there is a leading tab before this token, so it can't be a block sequence/mapping;
  // it can still be flow sequence/mapping or a scalar
  if (state.firstTabInLine !== -1) return false;

  if (state.anchor !== null) {
    state.anchorMap[state.anchor] = _result;
  }

  ch = state.input.charCodeAt(state.position);

  while (ch !== 0) {
    if (state.firstTabInLine !== -1) {
      state.position = state.firstTabInLine;
      throwError(state, 'tab characters must not be used in indentation');
    }

    if (ch !== 0x2D/* - */) {
      break;
    }

    following = state.input.charCodeAt(state.position + 1);

    if (!is_WS_OR_EOL(following)) {
      break;
    }

    detected = true;
    state.position++;

    if (skipSeparationSpace(state, true, -1)) {
      if (state.lineIndent <= nodeIndent) {
        _result.push(null);
        ch = state.input.charCodeAt(state.position);
        continue;
      }
    }

    _line = state.line;
    composeNode(state, nodeIndent, CONTEXT_BLOCK_IN, false, true);
    _result.push(state.result);
    skipSeparationSpace(state, true, -1);

    ch = state.input.charCodeAt(state.position);

    if ((state.line === _line || state.lineIndent > nodeIndent) && (ch !== 0)) {
      throwError(state, 'bad indentation of a sequence entry');
    } else if (state.lineIndent < nodeIndent) {
      break;
    }
  }

  if (detected) {
    state.tag = _tag;
    state.anchor = _anchor;
    state.kind = 'sequence';
    state.result = _result;
    return true;
  }
  return false;
}

function readBlockMapping(state, nodeIndent, flowIndent) {
  var following,
      allowCompact,
      _line,
      _keyLine,
      _keyLineStart,
      _keyPos,
      _tag          = state.tag,
      _anchor       = state.anchor,
      _result       = {},
      overridableKeys = Object.create(null),
      keyTag        = null,
      keyNode       = null,
      valueNode     = null,
      atExplicitKey = false,
      detected      = false,
      ch;

  // there is a leading tab before this token, so it can't be a block sequence/mapping;
  // it can still be flow sequence/mapping or a scalar
  if (state.firstTabInLine !== -1) return false;

  if (state.anchor !== null) {
    state.anchorMap[state.anchor] = _result;
  }

  ch = state.input.charCodeAt(state.position);

  while (ch !== 0) {
    if (!atExplicitKey && state.firstTabInLine !== -1) {
      state.position = state.firstTabInLine;
      throwError(state, 'tab characters must not be used in indentation');
    }

    following = state.input.charCodeAt(state.position + 1);
    _line = state.line; // Save the current line.

    //
    // Explicit notation case. There are two separate blocks:
    // first for the key (denoted by "?") and second for the value (denoted by ":")
    //
    if ((ch === 0x3F/* ? */ || ch === 0x3A/* : */) && is_WS_OR_EOL(following)) {

      if (ch === 0x3F/* ? */) {
        if (atExplicitKey) {
          storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, null, _keyLine, _keyLineStart, _keyPos);
          keyTag = keyNode = valueNode = null;
        }

        detected = true;
        atExplicitKey = true;
        allowCompact = true;

      } else if (atExplicitKey) {
        // i.e. 0x3A/* : */ === character after the explicit key.
        atExplicitKey = false;
        allowCompact = true;

      } else {
        throwError(state, 'incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line');
      }

      state.position += 1;
      ch = following;

    //
    // Implicit notation case. Flow-style node as the key first, then ":", and the value.
    //
    } else {
      _keyLine = state.line;
      _keyLineStart = state.lineStart;
      _keyPos = state.position;

      if (!composeNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true)) {
        // Neither implicit nor explicit notation.
        // Reading is done. Go to the epilogue.
        break;
      }

      if (state.line === _line) {
        ch = state.input.charCodeAt(state.position);

        while (is_WHITE_SPACE(ch)) {
          ch = state.input.charCodeAt(++state.position);
        }

        if (ch === 0x3A/* : */) {
          ch = state.input.charCodeAt(++state.position);

          if (!is_WS_OR_EOL(ch)) {
            throwError(state, 'a whitespace character is expected after the key-value separator within a block mapping');
          }

          if (atExplicitKey) {
            storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, null, _keyLine, _keyLineStart, _keyPos);
            keyTag = keyNode = valueNode = null;
          }

          detected = true;
          atExplicitKey = false;
          allowCompact = false;
          keyTag = state.tag;
          keyNode = state.result;

        } else if (detected) {
          throwError(state, 'can not read an implicit mapping pair; a colon is missed');

        } else {
          state.tag = _tag;
          state.anchor = _anchor;
          return true; // Keep the result of `composeNode`.
        }

      } else if (detected) {
        throwError(state, 'can not read a block mapping entry; a multiline key may not be an implicit key');

      } else {
        state.tag = _tag;
        state.anchor = _anchor;
        return true; // Keep the result of `composeNode`.
      }
    }

    //
    // Common reading code for both explicit and implicit notations.
    //
    if (state.line === _line || state.lineIndent > nodeIndent) {
      if (atExplicitKey) {
        _keyLine = state.line;
        _keyLineStart = state.lineStart;
        _keyPos = state.position;
      }

      if (composeNode(state, nodeIndent, CONTEXT_BLOCK_OUT, true, allowCompact)) {
        if (atExplicitKey) {
          keyNode = state.result;
        } else {
          valueNode = state.result;
        }
      }

      if (!atExplicitKey) {
        storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, valueNode, _keyLine, _keyLineStart, _keyPos);
        keyTag = keyNode = valueNode = null;
      }

      skipSeparationSpace(state, true, -1);
      ch = state.input.charCodeAt(state.position);
    }

    if ((state.line === _line || state.lineIndent > nodeIndent) && (ch !== 0)) {
      throwError(state, 'bad indentation of a mapping entry');
    } else if (state.lineIndent < nodeIndent) {
      break;
    }
  }

  //
  // Epilogue.
  //

  // Special case: last mapping's node contains only the key in explicit notation.
  if (atExplicitKey) {
    storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, null, _keyLine, _keyLineStart, _keyPos);
  }

  // Expose the resulting mapping.
  if (detected) {
    state.tag = _tag;
    state.anchor = _anchor;
    state.kind = 'mapping';
    state.result = _result;
  }

  return detected;
}

function readTagProperty(state) {
  var _position,
      isVerbatim = false,
      isNamed    = false,
      tagHandle,
      tagName,
      ch;

  ch = state.input.charCodeAt(state.position);

  if (ch !== 0x21/* ! */) return false;

  if (state.tag !== null) {
    throwError(state, 'duplication of a tag property');
  }

  ch = state.input.charCodeAt(++state.position);

  if (ch === 0x3C/* < */) {
    isVerbatim = true;
    ch = state.input.charCodeAt(++state.position);

  } else if (ch === 0x21/* ! */) {
    isNamed = true;
    tagHandle = '!!';
    ch = state.input.charCodeAt(++state.position);

  } else {
    tagHandle = '!';
  }

  _position = state.position;

  if (isVerbatim) {
    do { ch = state.input.charCodeAt(++state.position); }
    while (ch !== 0 && ch !== 0x3E/* > */);

    if (state.position < state.length) {
      tagName = state.input.slice(_position, state.position);
      ch = state.input.charCodeAt(++state.position);
    } else {
      throwError(state, 'unexpected end of the stream within a verbatim tag');
    }
  } else {
    while (ch !== 0 && !is_WS_OR_EOL(ch)) {

      if (ch === 0x21/* ! */) {
        if (!isNamed) {
          tagHandle = state.input.slice(_position - 1, state.position + 1);

          if (!PATTERN_TAG_HANDLE.test(tagHandle)) {
            throwError(state, 'named tag handle cannot contain such characters');
          }

          isNamed = true;
          _position = state.position + 1;
        } else {
          throwError(state, 'tag suffix cannot contain exclamation marks');
        }
      }

      ch = state.input.charCodeAt(++state.position);
    }

    tagName = state.input.slice(_position, state.position);

    if (PATTERN_FLOW_INDICATORS.test(tagName)) {
      throwError(state, 'tag suffix cannot contain flow indicator characters');
    }
  }

  if (tagName && !PATTERN_TAG_URI.test(tagName)) {
    throwError(state, 'tag name cannot contain such characters: ' + tagName);
  }

  try {
    tagName = decodeURIComponent(tagName);
  } catch (err) {
    throwError(state, 'tag name is malformed: ' + tagName);
  }

  if (isVerbatim) {
    state.tag = tagName;

  } else if (_hasOwnProperty$1.call(state.tagMap, tagHandle)) {
    state.tag = state.tagMap[tagHandle] + tagName;

  } else if (tagHandle === '!') {
    state.tag = '!' + tagName;

  } else if (tagHandle === '!!') {
    state.tag = 'tag:yaml.org,2002:' + tagName;

  } else {
    throwError(state, 'undeclared tag handle "' + tagHandle + '"');
  }

  return true;
}

function readAnchorProperty(state) {
  var _position,
      ch;

  ch = state.input.charCodeAt(state.position);

  if (ch !== 0x26/* & */) return false;

  if (state.anchor !== null) {
    throwError(state, 'duplication of an anchor property');
  }

  ch = state.input.charCodeAt(++state.position);
  _position = state.position;

  while (ch !== 0 && !is_WS_OR_EOL(ch) && !is_FLOW_INDICATOR(ch)) {
    ch = state.input.charCodeAt(++state.position);
  }

  if (state.position === _position) {
    throwError(state, 'name of an anchor node must contain at least one character');
  }

  state.anchor = state.input.slice(_position, state.position);
  return true;
}

function readAlias(state) {
  var _position, alias,
      ch;

  ch = state.input.charCodeAt(state.position);

  if (ch !== 0x2A/* * */) return false;

  ch = state.input.charCodeAt(++state.position);
  _position = state.position;

  while (ch !== 0 && !is_WS_OR_EOL(ch) && !is_FLOW_INDICATOR(ch)) {
    ch = state.input.charCodeAt(++state.position);
  }

  if (state.position === _position) {
    throwError(state, 'name of an alias node must contain at least one character');
  }

  alias = state.input.slice(_position, state.position);

  if (!_hasOwnProperty$1.call(state.anchorMap, alias)) {
    throwError(state, 'unidentified alias "' + alias + '"');
  }

  state.result = state.anchorMap[alias];
  skipSeparationSpace(state, true, -1);
  return true;
}

function composeNode(state, parentIndent, nodeContext, allowToSeek, allowCompact) {
  var allowBlockStyles,
      allowBlockScalars,
      allowBlockCollections,
      indentStatus = 1, // 1: this>parent, 0: this=parent, -1: this<parent
      atNewLine  = false,
      hasContent = false,
      typeIndex,
      typeQuantity,
      typeList,
      type,
      flowIndent,
      blockIndent;

  if (state.listener !== null) {
    state.listener('open', state);
  }

  state.tag    = null;
  state.anchor = null;
  state.kind   = null;
  state.result = null;

  allowBlockStyles = allowBlockScalars = allowBlockCollections =
    CONTEXT_BLOCK_OUT === nodeContext ||
    CONTEXT_BLOCK_IN  === nodeContext;

  if (allowToSeek) {
    if (skipSeparationSpace(state, true, -1)) {
      atNewLine = true;

      if (state.lineIndent > parentIndent) {
        indentStatus = 1;
      } else if (state.lineIndent === parentIndent) {
        indentStatus = 0;
      } else if (state.lineIndent < parentIndent) {
        indentStatus = -1;
      }
    }
  }

  if (indentStatus === 1) {
    while (readTagProperty(state) || readAnchorProperty(state)) {
      if (skipSeparationSpace(state, true, -1)) {
        atNewLine = true;
        allowBlockCollections = allowBlockStyles;

        if (state.lineIndent > parentIndent) {
          indentStatus = 1;
        } else if (state.lineIndent === parentIndent) {
          indentStatus = 0;
        } else if (state.lineIndent < parentIndent) {
          indentStatus = -1;
        }
      } else {
        allowBlockCollections = false;
      }
    }
  }

  if (allowBlockCollections) {
    allowBlockCollections = atNewLine || allowCompact;
  }

  if (indentStatus === 1 || CONTEXT_BLOCK_OUT === nodeContext) {
    if (CONTEXT_FLOW_IN === nodeContext || CONTEXT_FLOW_OUT === nodeContext) {
      flowIndent = parentIndent;
    } else {
      flowIndent = parentIndent + 1;
    }

    blockIndent = state.position - state.lineStart;

    if (indentStatus === 1) {
      if (allowBlockCollections &&
          (readBlockSequence(state, blockIndent) ||
           readBlockMapping(state, blockIndent, flowIndent)) ||
          readFlowCollection(state, flowIndent)) {
        hasContent = true;
      } else {
        if ((allowBlockScalars && readBlockScalar(state, flowIndent)) ||
            readSingleQuotedScalar(state, flowIndent) ||
            readDoubleQuotedScalar(state, flowIndent)) {
          hasContent = true;

        } else if (readAlias(state)) {
          hasContent = true;

          if (state.tag !== null || state.anchor !== null) {
            throwError(state, 'alias node should not have any properties');
          }

        } else if (readPlainScalar(state, flowIndent, CONTEXT_FLOW_IN === nodeContext)) {
          hasContent = true;

          if (state.tag === null) {
            state.tag = '?';
          }
        }

        if (state.anchor !== null) {
          state.anchorMap[state.anchor] = state.result;
        }
      }
    } else if (indentStatus === 0) {
      // Special case: block sequences are allowed to have same indentation level as the parent.
      // http://www.yaml.org/spec/1.2/spec.html#id2799784
      hasContent = allowBlockCollections && readBlockSequence(state, blockIndent);
    }
  }

  if (state.tag === null) {
    if (state.anchor !== null) {
      state.anchorMap[state.anchor] = state.result;
    }

  } else if (state.tag === '?') {
    // Implicit resolving is not allowed for non-scalar types, and '?'
    // non-specific tag is only automatically assigned to plain scalars.
    //
    // We only need to check kind conformity in case user explicitly assigns '?'
    // tag, for example like this: "!<?> [0]"
    //
    if (state.result !== null && state.kind !== 'scalar') {
      throwError(state, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + state.kind + '"');
    }

    for (typeIndex = 0, typeQuantity = state.implicitTypes.length; typeIndex < typeQuantity; typeIndex += 1) {
      type = state.implicitTypes[typeIndex];

      if (type.resolve(state.result)) { // `state.result` updated in resolver if matched
        state.result = type.construct(state.result);
        state.tag = type.tag;
        if (state.anchor !== null) {
          state.anchorMap[state.anchor] = state.result;
        }
        break;
      }
    }
  } else if (state.tag !== '!') {
    if (_hasOwnProperty$1.call(state.typeMap[state.kind || 'fallback'], state.tag)) {
      type = state.typeMap[state.kind || 'fallback'][state.tag];
    } else {
      // looking for multi type
      type = null;
      typeList = state.typeMap.multi[state.kind || 'fallback'];

      for (typeIndex = 0, typeQuantity = typeList.length; typeIndex < typeQuantity; typeIndex += 1) {
        if (state.tag.slice(0, typeList[typeIndex].tag.length) === typeList[typeIndex].tag) {
          type = typeList[typeIndex];
          break;
        }
      }
    }

    if (!type) {
      throwError(state, 'unknown tag !<' + state.tag + '>');
    }

    if (state.result !== null && type.kind !== state.kind) {
      throwError(state, 'unacceptable node kind for !<' + state.tag + '> tag; it should be "' + type.kind + '", not "' + state.kind + '"');
    }

    if (!type.resolve(state.result, state.tag)) { // `state.result` updated in resolver if matched
      throwError(state, 'cannot resolve a node with !<' + state.tag + '> explicit tag');
    } else {
      state.result = type.construct(state.result, state.tag);
      if (state.anchor !== null) {
        state.anchorMap[state.anchor] = state.result;
      }
    }
  }

  if (state.listener !== null) {
    state.listener('close', state);
  }
  return state.tag !== null ||  state.anchor !== null || hasContent;
}

function readDocument(state) {
  var documentStart = state.position,
      _position,
      directiveName,
      directiveArgs,
      hasDirectives = false,
      ch;

  state.version = null;
  state.checkLineBreaks = state.legacy;
  state.tagMap = Object.create(null);
  state.anchorMap = Object.create(null);

  while ((ch = state.input.charCodeAt(state.position)) !== 0) {
    skipSeparationSpace(state, true, -1);

    ch = state.input.charCodeAt(state.position);

    if (state.lineIndent > 0 || ch !== 0x25/* % */) {
      break;
    }

    hasDirectives = true;
    ch = state.input.charCodeAt(++state.position);
    _position = state.position;

    while (ch !== 0 && !is_WS_OR_EOL(ch)) {
      ch = state.input.charCodeAt(++state.position);
    }

    directiveName = state.input.slice(_position, state.position);
    directiveArgs = [];

    if (directiveName.length < 1) {
      throwError(state, 'directive name must not be less than one character in length');
    }

    while (ch !== 0) {
      while (is_WHITE_SPACE(ch)) {
        ch = state.input.charCodeAt(++state.position);
      }

      if (ch === 0x23/* # */) {
        do { ch = state.input.charCodeAt(++state.position); }
        while (ch !== 0 && !is_EOL(ch));
        break;
      }

      if (is_EOL(ch)) break;

      _position = state.position;

      while (ch !== 0 && !is_WS_OR_EOL(ch)) {
        ch = state.input.charCodeAt(++state.position);
      }

      directiveArgs.push(state.input.slice(_position, state.position));
    }

    if (ch !== 0) readLineBreak(state);

    if (_hasOwnProperty$1.call(directiveHandlers, directiveName)) {
      directiveHandlers[directiveName](state, directiveName, directiveArgs);
    } else {
      throwWarning(state, 'unknown document directive "' + directiveName + '"');
    }
  }

  skipSeparationSpace(state, true, -1);

  if (state.lineIndent === 0 &&
      state.input.charCodeAt(state.position)     === 0x2D/* - */ &&
      state.input.charCodeAt(state.position + 1) === 0x2D/* - */ &&
      state.input.charCodeAt(state.position + 2) === 0x2D/* - */) {
    state.position += 3;
    skipSeparationSpace(state, true, -1);

  } else if (hasDirectives) {
    throwError(state, 'directives end mark is expected');
  }

  composeNode(state, state.lineIndent - 1, CONTEXT_BLOCK_OUT, false, true);
  skipSeparationSpace(state, true, -1);

  if (state.checkLineBreaks &&
      PATTERN_NON_ASCII_LINE_BREAKS.test(state.input.slice(documentStart, state.position))) {
    throwWarning(state, 'non-ASCII line breaks are interpreted as content');
  }

  state.documents.push(state.result);

  if (state.position === state.lineStart && testDocumentSeparator(state)) {

    if (state.input.charCodeAt(state.position) === 0x2E/* . */) {
      state.position += 3;
      skipSeparationSpace(state, true, -1);
    }
    return;
  }

  if (state.position < (state.length - 1)) {
    throwError(state, 'end of the stream or a document separator is expected');
  } else {
    return;
  }
}


function loadDocuments(input, options) {
  input = String(input);
  options = options || {};

  if (input.length !== 0) {

    // Add tailing `\n` if not exists
    if (input.charCodeAt(input.length - 1) !== 0x0A/* LF */ &&
        input.charCodeAt(input.length - 1) !== 0x0D/* CR */) {
      input += '\n';
    }

    // Strip BOM
    if (input.charCodeAt(0) === 0xFEFF) {
      input = input.slice(1);
    }
  }

  var state = new State$1(input, options);

  var nullpos = input.indexOf('\0');

  if (nullpos !== -1) {
    state.position = nullpos;
    throwError(state, 'null byte is not allowed in input');
  }

  // Use 0 as string terminator. That significantly simplifies bounds check.
  state.input += '\0';

  while (state.input.charCodeAt(state.position) === 0x20/* Space */) {
    state.lineIndent += 1;
    state.position += 1;
  }

  while (state.position < (state.length - 1)) {
    readDocument(state);
  }

  return state.documents;
}


function loadAll$1(input, iterator, options) {
  if (iterator !== null && typeof iterator === 'object' && typeof options === 'undefined') {
    options = iterator;
    iterator = null;
  }

  var documents = loadDocuments(input, options);

  if (typeof iterator !== 'function') {
    return documents;
  }

  for (var index = 0, length = documents.length; index < length; index += 1) {
    iterator(documents[index]);
  }
}


function load$1(input, options) {
  var documents = loadDocuments(input, options);

  if (documents.length === 0) {
    /*eslint-disable no-undefined*/
    return undefined;
  } else if (documents.length === 1) {
    return documents[0];
  }
  throw new exception('expected a single document in the stream, but found more');
}


var loadAll_1 = loadAll$1;
var load_1    = load$1;

var loader = {
	loadAll: loadAll_1,
	load: load_1
};

/*eslint-disable no-use-before-define*/





var _toString       = Object.prototype.toString;
var _hasOwnProperty = Object.prototype.hasOwnProperty;

var CHAR_BOM                  = 0xFEFF;
var CHAR_TAB                  = 0x09; /* Tab */
var CHAR_LINE_FEED            = 0x0A; /* LF */
var CHAR_CARRIAGE_RETURN      = 0x0D; /* CR */
var CHAR_SPACE                = 0x20; /* Space */
var CHAR_EXCLAMATION          = 0x21; /* ! */
var CHAR_DOUBLE_QUOTE         = 0x22; /* " */
var CHAR_SHARP                = 0x23; /* # */
var CHAR_PERCENT              = 0x25; /* % */
var CHAR_AMPERSAND            = 0x26; /* & */
var CHAR_SINGLE_QUOTE         = 0x27; /* ' */
var CHAR_ASTERISK             = 0x2A; /* * */
var CHAR_COMMA                = 0x2C; /* , */
var CHAR_MINUS                = 0x2D; /* - */
var CHAR_COLON                = 0x3A; /* : */
var CHAR_EQUALS               = 0x3D; /* = */
var CHAR_GREATER_THAN         = 0x3E; /* > */
var CHAR_QUESTION             = 0x3F; /* ? */
var CHAR_COMMERCIAL_AT        = 0x40; /* @ */
var CHAR_LEFT_SQUARE_BRACKET  = 0x5B; /* [ */
var CHAR_RIGHT_SQUARE_BRACKET = 0x5D; /* ] */
var CHAR_GRAVE_ACCENT         = 0x60; /* ` */
var CHAR_LEFT_CURLY_BRACKET   = 0x7B; /* { */
var CHAR_VERTICAL_LINE        = 0x7C; /* | */
var CHAR_RIGHT_CURLY_BRACKET  = 0x7D; /* } */

var ESCAPE_SEQUENCES = {};

ESCAPE_SEQUENCES[0x00]   = '\\0';
ESCAPE_SEQUENCES[0x07]   = '\\a';
ESCAPE_SEQUENCES[0x08]   = '\\b';
ESCAPE_SEQUENCES[0x09]   = '\\t';
ESCAPE_SEQUENCES[0x0A]   = '\\n';
ESCAPE_SEQUENCES[0x0B]   = '\\v';
ESCAPE_SEQUENCES[0x0C]   = '\\f';
ESCAPE_SEQUENCES[0x0D]   = '\\r';
ESCAPE_SEQUENCES[0x1B]   = '\\e';
ESCAPE_SEQUENCES[0x22]   = '\\"';
ESCAPE_SEQUENCES[0x5C]   = '\\\\';
ESCAPE_SEQUENCES[0x85]   = '\\N';
ESCAPE_SEQUENCES[0xA0]   = '\\_';
ESCAPE_SEQUENCES[0x2028] = '\\L';
ESCAPE_SEQUENCES[0x2029] = '\\P';

var DEPRECATED_BOOLEANS_SYNTAX = [
  'y', 'Y', 'yes', 'Yes', 'YES', 'on', 'On', 'ON',
  'n', 'N', 'no', 'No', 'NO', 'off', 'Off', 'OFF'
];

var DEPRECATED_BASE60_SYNTAX = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;

function compileStyleMap(schema, map) {
  var result, keys, index, length, tag, style, type;

  if (map === null) return {};

  result = {};
  keys = Object.keys(map);

  for (index = 0, length = keys.length; index < length; index += 1) {
    tag = keys[index];
    style = String(map[tag]);

    if (tag.slice(0, 2) === '!!') {
      tag = 'tag:yaml.org,2002:' + tag.slice(2);
    }
    type = schema.compiledTypeMap['fallback'][tag];

    if (type && _hasOwnProperty.call(type.styleAliases, style)) {
      style = type.styleAliases[style];
    }

    result[tag] = style;
  }

  return result;
}

function encodeHex(character) {
  var string, handle, length;

  string = character.toString(16).toUpperCase();

  if (character <= 0xFF) {
    handle = 'x';
    length = 2;
  } else if (character <= 0xFFFF) {
    handle = 'u';
    length = 4;
  } else if (character <= 0xFFFFFFFF) {
    handle = 'U';
    length = 8;
  } else {
    throw new exception('code point within a string may not be greater than 0xFFFFFFFF');
  }

  return '\\' + handle + common.repeat('0', length - string.length) + string;
}


var QUOTING_TYPE_SINGLE = 1,
    QUOTING_TYPE_DOUBLE = 2;

function State(options) {
  this.schema        = options['schema'] || _default;
  this.indent        = Math.max(1, (options['indent'] || 2));
  this.noArrayIndent = options['noArrayIndent'] || false;
  this.skipInvalid   = options['skipInvalid'] || false;
  this.flowLevel     = (common.isNothing(options['flowLevel']) ? -1 : options['flowLevel']);
  this.styleMap      = compileStyleMap(this.schema, options['styles'] || null);
  this.sortKeys      = options['sortKeys'] || false;
  this.lineWidth     = options['lineWidth'] || 80;
  this.noRefs        = options['noRefs'] || false;
  this.noCompatMode  = options['noCompatMode'] || false;
  this.condenseFlow  = options['condenseFlow'] || false;
  this.quotingType   = options['quotingType'] === '"' ? QUOTING_TYPE_DOUBLE : QUOTING_TYPE_SINGLE;
  this.forceQuotes   = options['forceQuotes'] || false;
  this.replacer      = typeof options['replacer'] === 'function' ? options['replacer'] : null;

  this.implicitTypes = this.schema.compiledImplicit;
  this.explicitTypes = this.schema.compiledExplicit;

  this.tag = null;
  this.result = '';

  this.duplicates = [];
  this.usedDuplicates = null;
}

// Indents every line in a string. Empty lines (\n only) are not indented.
function indentString(string, spaces) {
  var ind = common.repeat(' ', spaces),
      position = 0,
      next = -1,
      result = '',
      line,
      length = string.length;

  while (position < length) {
    next = string.indexOf('\n', position);
    if (next === -1) {
      line = string.slice(position);
      position = length;
    } else {
      line = string.slice(position, next + 1);
      position = next + 1;
    }

    if (line.length && line !== '\n') result += ind;

    result += line;
  }

  return result;
}

function generateNextLine(state, level) {
  return '\n' + common.repeat(' ', state.indent * level);
}

function testImplicitResolving(state, str) {
  var index, length, type;

  for (index = 0, length = state.implicitTypes.length; index < length; index += 1) {
    type = state.implicitTypes[index];

    if (type.resolve(str)) {
      return true;
    }
  }

  return false;
}

// [33] s-white ::= s-space | s-tab
function isWhitespace(c) {
  return c === CHAR_SPACE || c === CHAR_TAB;
}

// Returns true if the character can be printed without escaping.
// From YAML 1.2: "any allowed characters known to be non-printable
// should also be escaped. [However,] This isn’t mandatory"
// Derived from nb-char - \t - #x85 - #xA0 - #x2028 - #x2029.
function isPrintable(c) {
  return  (0x00020 <= c && c <= 0x00007E)
      || ((0x000A1 <= c && c <= 0x00D7FF) && c !== 0x2028 && c !== 0x2029)
      || ((0x0E000 <= c && c <= 0x00FFFD) && c !== CHAR_BOM)
      ||  (0x10000 <= c && c <= 0x10FFFF);
}

// [34] ns-char ::= nb-char - s-white
// [27] nb-char ::= c-printable - b-char - c-byte-order-mark
// [26] b-char  ::= b-line-feed | b-carriage-return
// Including s-white (for some reason, examples doesn't match specs in this aspect)
// ns-char ::= c-printable - b-line-feed - b-carriage-return - c-byte-order-mark
function isNsCharOrWhitespace(c) {
  return isPrintable(c)
    && c !== CHAR_BOM
    // - b-char
    && c !== CHAR_CARRIAGE_RETURN
    && c !== CHAR_LINE_FEED;
}

// [127]  ns-plain-safe(c) ::= c = flow-out  ⇒ ns-plain-safe-out
//                             c = flow-in   ⇒ ns-plain-safe-in
//                             c = block-key ⇒ ns-plain-safe-out
//                             c = flow-key  ⇒ ns-plain-safe-in
// [128] ns-plain-safe-out ::= ns-char
// [129]  ns-plain-safe-in ::= ns-char - c-flow-indicator
// [130]  ns-plain-char(c) ::=  ( ns-plain-safe(c) - “:” - “#” )
//                            | ( /* An ns-char preceding */ “#” )
//                            | ( “:” /* Followed by an ns-plain-safe(c) */ )
function isPlainSafe(c, prev, inblock) {
  var cIsNsCharOrWhitespace = isNsCharOrWhitespace(c);
  var cIsNsChar = cIsNsCharOrWhitespace && !isWhitespace(c);
  return (
    // ns-plain-safe
    inblock ? // c = flow-in
      cIsNsCharOrWhitespace
      : cIsNsCharOrWhitespace
        // - c-flow-indicator
        && c !== CHAR_COMMA
        && c !== CHAR_LEFT_SQUARE_BRACKET
        && c !== CHAR_RIGHT_SQUARE_BRACKET
        && c !== CHAR_LEFT_CURLY_BRACKET
        && c !== CHAR_RIGHT_CURLY_BRACKET
  )
    // ns-plain-char
    && c !== CHAR_SHARP // false on '#'
    && !(prev === CHAR_COLON && !cIsNsChar) // false on ': '
    || (isNsCharOrWhitespace(prev) && !isWhitespace(prev) && c === CHAR_SHARP) // change to true on '[^ ]#'
    || (prev === CHAR_COLON && cIsNsChar); // change to true on ':[^ ]'
}

// Simplified test for values allowed as the first character in plain style.
function isPlainSafeFirst(c) {
  // Uses a subset of ns-char - c-indicator
  // where ns-char = nb-char - s-white.
  // No support of ( ( “?” | “:” | “-” ) /* Followed by an ns-plain-safe(c)) */ ) part
  return isPrintable(c) && c !== CHAR_BOM
    && !isWhitespace(c) // - s-white
    // - (c-indicator ::=
    // “-” | “?” | “:” | “,” | “[” | “]” | “{” | “}”
    && c !== CHAR_MINUS
    && c !== CHAR_QUESTION
    && c !== CHAR_COLON
    && c !== CHAR_COMMA
    && c !== CHAR_LEFT_SQUARE_BRACKET
    && c !== CHAR_RIGHT_SQUARE_BRACKET
    && c !== CHAR_LEFT_CURLY_BRACKET
    && c !== CHAR_RIGHT_CURLY_BRACKET
    // | “#” | “&” | “*” | “!” | “|” | “=” | “>” | “'” | “"”
    && c !== CHAR_SHARP
    && c !== CHAR_AMPERSAND
    && c !== CHAR_ASTERISK
    && c !== CHAR_EXCLAMATION
    && c !== CHAR_VERTICAL_LINE
    && c !== CHAR_EQUALS
    && c !== CHAR_GREATER_THAN
    && c !== CHAR_SINGLE_QUOTE
    && c !== CHAR_DOUBLE_QUOTE
    // | “%” | “@” | “`”)
    && c !== CHAR_PERCENT
    && c !== CHAR_COMMERCIAL_AT
    && c !== CHAR_GRAVE_ACCENT;
}

// Simplified test for values allowed as the last character in plain style.
function isPlainSafeLast(c) {
  // just not whitespace or colon, it will be checked to be plain character later
  return !isWhitespace(c) && c !== CHAR_COLON;
}

// Same as 'string'.codePointAt(pos), but works in older browsers.
function codePointAt(string, pos) {
  var first = string.charCodeAt(pos), second;
  if (first >= 0xD800 && first <= 0xDBFF && pos + 1 < string.length) {
    second = string.charCodeAt(pos + 1);
    if (second >= 0xDC00 && second <= 0xDFFF) {
      // https://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
      return (first - 0xD800) * 0x400 + second - 0xDC00 + 0x10000;
    }
  }
  return first;
}

// Determines whether block indentation indicator is required.
function needIndentIndicator(string) {
  var leadingSpaceRe = /^\n* /;
  return leadingSpaceRe.test(string);
}

var STYLE_PLAIN   = 1,
    STYLE_SINGLE  = 2,
    STYLE_LITERAL = 3,
    STYLE_FOLDED  = 4,
    STYLE_DOUBLE  = 5;

// Determines which scalar styles are possible and returns the preferred style.
// lineWidth = -1 => no limit.
// Pre-conditions: str.length > 0.
// Post-conditions:
//    STYLE_PLAIN or STYLE_SINGLE => no \n are in the string.
//    STYLE_LITERAL => no lines are suitable for folding (or lineWidth is -1).
//    STYLE_FOLDED => a line > lineWidth and can be folded (and lineWidth != -1).
function chooseScalarStyle(string, singleLineOnly, indentPerLevel, lineWidth,
  testAmbiguousType, quotingType, forceQuotes, inblock) {

  var i;
  var char = 0;
  var prevChar = null;
  var hasLineBreak = false;
  var hasFoldableLine = false; // only checked if shouldTrackWidth
  var shouldTrackWidth = lineWidth !== -1;
  var previousLineBreak = -1; // count the first line correctly
  var plain = isPlainSafeFirst(codePointAt(string, 0))
          && isPlainSafeLast(codePointAt(string, string.length - 1));

  if (singleLineOnly || forceQuotes) {
    // Case: no block styles.
    // Check for disallowed characters to rule out plain and single.
    for (i = 0; i < string.length; char >= 0x10000 ? i += 2 : i++) {
      char = codePointAt(string, i);
      if (!isPrintable(char)) {
        return STYLE_DOUBLE;
      }
      plain = plain && isPlainSafe(char, prevChar, inblock);
      prevChar = char;
    }
  } else {
    // Case: block styles permitted.
    for (i = 0; i < string.length; char >= 0x10000 ? i += 2 : i++) {
      char = codePointAt(string, i);
      if (char === CHAR_LINE_FEED) {
        hasLineBreak = true;
        // Check if any line can be folded.
        if (shouldTrackWidth) {
          hasFoldableLine = hasFoldableLine ||
            // Foldable line = too long, and not more-indented.
            (i - previousLineBreak - 1 > lineWidth &&
             string[previousLineBreak + 1] !== ' ');
          previousLineBreak = i;
        }
      } else if (!isPrintable(char)) {
        return STYLE_DOUBLE;
      }
      plain = plain && isPlainSafe(char, prevChar, inblock);
      prevChar = char;
    }
    // in case the end is missing a \n
    hasFoldableLine = hasFoldableLine || (shouldTrackWidth &&
      (i - previousLineBreak - 1 > lineWidth &&
       string[previousLineBreak + 1] !== ' '));
  }
  // Although every style can represent \n without escaping, prefer block styles
  // for multiline, since they're more readable and they don't add empty lines.
  // Also prefer folding a super-long line.
  if (!hasLineBreak && !hasFoldableLine) {
    // Strings interpretable as another type have to be quoted;
    // e.g. the string 'true' vs. the boolean true.
    if (plain && !forceQuotes && !testAmbiguousType(string)) {
      return STYLE_PLAIN;
    }
    return quotingType === QUOTING_TYPE_DOUBLE ? STYLE_DOUBLE : STYLE_SINGLE;
  }
  // Edge case: block indentation indicator can only have one digit.
  if (indentPerLevel > 9 && needIndentIndicator(string)) {
    return STYLE_DOUBLE;
  }
  // At this point we know block styles are valid.
  // Prefer literal style unless we want to fold.
  if (!forceQuotes) {
    return hasFoldableLine ? STYLE_FOLDED : STYLE_LITERAL;
  }
  return quotingType === QUOTING_TYPE_DOUBLE ? STYLE_DOUBLE : STYLE_SINGLE;
}

// Note: line breaking/folding is implemented for only the folded style.
// NB. We drop the last trailing newline (if any) of a returned block scalar
//  since the dumper adds its own newline. This always works:
//    • No ending newline => unaffected; already using strip "-" chomping.
//    • Ending newline    => removed then restored.
//  Importantly, this keeps the "+" chomp indicator from gaining an extra line.
function writeScalar(state, string, level, iskey, inblock) {
  state.dump = (function () {
    if (string.length === 0) {
      return state.quotingType === QUOTING_TYPE_DOUBLE ? '""' : "''";
    }
    if (!state.noCompatMode) {
      if (DEPRECATED_BOOLEANS_SYNTAX.indexOf(string) !== -1 || DEPRECATED_BASE60_SYNTAX.test(string)) {
        return state.quotingType === QUOTING_TYPE_DOUBLE ? ('"' + string + '"') : ("'" + string + "'");
      }
    }

    var indent = state.indent * Math.max(1, level); // no 0-indent scalars
    // As indentation gets deeper, let the width decrease monotonically
    // to the lower bound min(state.lineWidth, 40).
    // Note that this implies
    //  state.lineWidth ≤ 40 + state.indent: width is fixed at the lower bound.
    //  state.lineWidth > 40 + state.indent: width decreases until the lower bound.
    // This behaves better than a constant minimum width which disallows narrower options,
    // or an indent threshold which causes the width to suddenly increase.
    var lineWidth = state.lineWidth === -1
      ? -1 : Math.max(Math.min(state.lineWidth, 40), state.lineWidth - indent);

    // Without knowing if keys are implicit/explicit, assume implicit for safety.
    var singleLineOnly = iskey
      // No block styles in flow mode.
      || (state.flowLevel > -1 && level >= state.flowLevel);
    function testAmbiguity(string) {
      return testImplicitResolving(state, string);
    }

    switch (chooseScalarStyle(string, singleLineOnly, state.indent, lineWidth,
      testAmbiguity, state.quotingType, state.forceQuotes && !iskey, inblock)) {

      case STYLE_PLAIN:
        return string;
      case STYLE_SINGLE:
        return "'" + string.replace(/'/g, "''") + "'";
      case STYLE_LITERAL:
        return '|' + blockHeader(string, state.indent)
          + dropEndingNewline(indentString(string, indent));
      case STYLE_FOLDED:
        return '>' + blockHeader(string, state.indent)
          + dropEndingNewline(indentString(foldString(string, lineWidth), indent));
      case STYLE_DOUBLE:
        return '"' + escapeString(string) + '"';
      default:
        throw new exception('impossible error: invalid scalar style');
    }
  }());
}

// Pre-conditions: string is valid for a block scalar, 1 <= indentPerLevel <= 9.
function blockHeader(string, indentPerLevel) {
  var indentIndicator = needIndentIndicator(string) ? String(indentPerLevel) : '';

  // note the special case: the string '\n' counts as a "trailing" empty line.
  var clip =          string[string.length - 1] === '\n';
  var keep = clip && (string[string.length - 2] === '\n' || string === '\n');
  var chomp = keep ? '+' : (clip ? '' : '-');

  return indentIndicator + chomp + '\n';
}

// (See the note for writeScalar.)
function dropEndingNewline(string) {
  return string[string.length - 1] === '\n' ? string.slice(0, -1) : string;
}

// Note: a long line without a suitable break point will exceed the width limit.
// Pre-conditions: every char in str isPrintable, str.length > 0, width > 0.
function foldString(string, width) {
  // In folded style, $k$ consecutive newlines output as $k+1$ newlines—
  // unless they're before or after a more-indented line, or at the very
  // beginning or end, in which case $k$ maps to $k$.
  // Therefore, parse each chunk as newline(s) followed by a content line.
  var lineRe = /(\n+)([^\n]*)/g;

  // first line (possibly an empty line)
  var result = (function () {
    var nextLF = string.indexOf('\n');
    nextLF = nextLF !== -1 ? nextLF : string.length;
    lineRe.lastIndex = nextLF;
    return foldLine(string.slice(0, nextLF), width);
  }());
  // If we haven't reached the first content line yet, don't add an extra \n.
  var prevMoreIndented = string[0] === '\n' || string[0] === ' ';
  var moreIndented;

  // rest of the lines
  var match;
  while ((match = lineRe.exec(string))) {
    var prefix = match[1], line = match[2];
    moreIndented = (line[0] === ' ');
    result += prefix
      + (!prevMoreIndented && !moreIndented && line !== ''
        ? '\n' : '')
      + foldLine(line, width);
    prevMoreIndented = moreIndented;
  }

  return result;
}

// Greedy line breaking.
// Picks the longest line under the limit each time,
// otherwise settles for the shortest line over the limit.
// NB. More-indented lines *cannot* be folded, as that would add an extra \n.
function foldLine(line, width) {
  if (line === '' || line[0] === ' ') return line;

  // Since a more-indented line adds a \n, breaks can't be followed by a space.
  var breakRe = / [^ ]/g; // note: the match index will always be <= length-2.
  var match;
  // start is an inclusive index. end, curr, and next are exclusive.
  var start = 0, end, curr = 0, next = 0;
  var result = '';

  // Invariants: 0 <= start <= length-1.
  //   0 <= curr <= next <= max(0, length-2). curr - start <= width.
  // Inside the loop:
  //   A match implies length >= 2, so curr and next are <= length-2.
  while ((match = breakRe.exec(line))) {
    next = match.index;
    // maintain invariant: curr - start <= width
    if (next - start > width) {
      end = (curr > start) ? curr : next; // derive end <= length-2
      result += '\n' + line.slice(start, end);
      // skip the space that was output as \n
      start = end + 1;                    // derive start <= length-1
    }
    curr = next;
  }

  // By the invariants, start <= length-1, so there is something left over.
  // It is either the whole string or a part starting from non-whitespace.
  result += '\n';
  // Insert a break if the remainder is too long and there is a break available.
  if (line.length - start > width && curr > start) {
    result += line.slice(start, curr) + '\n' + line.slice(curr + 1);
  } else {
    result += line.slice(start);
  }

  return result.slice(1); // drop extra \n joiner
}

// Escapes a double-quoted string.
function escapeString(string) {
  var result = '';
  var char = 0;
  var escapeSeq;

  for (var i = 0; i < string.length; char >= 0x10000 ? i += 2 : i++) {
    char = codePointAt(string, i);
    escapeSeq = ESCAPE_SEQUENCES[char];

    if (!escapeSeq && isPrintable(char)) {
      result += string[i];
      if (char >= 0x10000) result += string[i + 1];
    } else {
      result += escapeSeq || encodeHex(char);
    }
  }

  return result;
}

function writeFlowSequence(state, level, object) {
  var _result = '',
      _tag    = state.tag,
      index,
      length,
      value;

  for (index = 0, length = object.length; index < length; index += 1) {
    value = object[index];

    if (state.replacer) {
      value = state.replacer.call(object, String(index), value);
    }

    // Write only valid elements, put null instead of invalid elements.
    if (writeNode(state, level, value, false, false) ||
        (typeof value === 'undefined' &&
         writeNode(state, level, null, false, false))) {

      if (_result !== '') _result += ',' + (!state.condenseFlow ? ' ' : '');
      _result += state.dump;
    }
  }

  state.tag = _tag;
  state.dump = '[' + _result + ']';
}

function writeBlockSequence(state, level, object, compact) {
  var _result = '',
      _tag    = state.tag,
      index,
      length,
      value;

  for (index = 0, length = object.length; index < length; index += 1) {
    value = object[index];

    if (state.replacer) {
      value = state.replacer.call(object, String(index), value);
    }

    // Write only valid elements, put null instead of invalid elements.
    if (writeNode(state, level + 1, value, true, true, false, true) ||
        (typeof value === 'undefined' &&
         writeNode(state, level + 1, null, true, true, false, true))) {

      if (!compact || _result !== '') {
        _result += generateNextLine(state, level);
      }

      if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
        _result += '-';
      } else {
        _result += '- ';
      }

      _result += state.dump;
    }
  }

  state.tag = _tag;
  state.dump = _result || '[]'; // Empty sequence if no valid values.
}

function writeFlowMapping(state, level, object) {
  var _result       = '',
      _tag          = state.tag,
      objectKeyList = Object.keys(object),
      index,
      length,
      objectKey,
      objectValue,
      pairBuffer;

  for (index = 0, length = objectKeyList.length; index < length; index += 1) {

    pairBuffer = '';
    if (_result !== '') pairBuffer += ', ';

    if (state.condenseFlow) pairBuffer += '"';

    objectKey = objectKeyList[index];
    objectValue = object[objectKey];

    if (state.replacer) {
      objectValue = state.replacer.call(object, objectKey, objectValue);
    }

    if (!writeNode(state, level, objectKey, false, false)) {
      continue; // Skip this pair because of invalid key;
    }

    if (state.dump.length > 1024) pairBuffer += '? ';

    pairBuffer += state.dump + (state.condenseFlow ? '"' : '') + ':' + (state.condenseFlow ? '' : ' ');

    if (!writeNode(state, level, objectValue, false, false)) {
      continue; // Skip this pair because of invalid value.
    }

    pairBuffer += state.dump;

    // Both key and value are valid.
    _result += pairBuffer;
  }

  state.tag = _tag;
  state.dump = '{' + _result + '}';
}

function writeBlockMapping(state, level, object, compact) {
  var _result       = '',
      _tag          = state.tag,
      objectKeyList = Object.keys(object),
      index,
      length,
      objectKey,
      objectValue,
      explicitPair,
      pairBuffer;

  // Allow sorting keys so that the output file is deterministic
  if (state.sortKeys === true) {
    // Default sorting
    objectKeyList.sort();
  } else if (typeof state.sortKeys === 'function') {
    // Custom sort function
    objectKeyList.sort(state.sortKeys);
  } else if (state.sortKeys) {
    // Something is wrong
    throw new exception('sortKeys must be a boolean or a function');
  }

  for (index = 0, length = objectKeyList.length; index < length; index += 1) {
    pairBuffer = '';

    if (!compact || _result !== '') {
      pairBuffer += generateNextLine(state, level);
    }

    objectKey = objectKeyList[index];
    objectValue = object[objectKey];

    if (state.replacer) {
      objectValue = state.replacer.call(object, objectKey, objectValue);
    }

    if (!writeNode(state, level + 1, objectKey, true, true, true)) {
      continue; // Skip this pair because of invalid key.
    }

    explicitPair = (state.tag !== null && state.tag !== '?') ||
                   (state.dump && state.dump.length > 1024);

    if (explicitPair) {
      if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
        pairBuffer += '?';
      } else {
        pairBuffer += '? ';
      }
    }

    pairBuffer += state.dump;

    if (explicitPair) {
      pairBuffer += generateNextLine(state, level);
    }

    if (!writeNode(state, level + 1, objectValue, true, explicitPair)) {
      continue; // Skip this pair because of invalid value.
    }

    if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
      pairBuffer += ':';
    } else {
      pairBuffer += ': ';
    }

    pairBuffer += state.dump;

    // Both key and value are valid.
    _result += pairBuffer;
  }

  state.tag = _tag;
  state.dump = _result || '{}'; // Empty mapping if no valid pairs.
}

function detectType(state, object, explicit) {
  var _result, typeList, index, length, type, style;

  typeList = explicit ? state.explicitTypes : state.implicitTypes;

  for (index = 0, length = typeList.length; index < length; index += 1) {
    type = typeList[index];

    if ((type.instanceOf  || type.predicate) &&
        (!type.instanceOf || ((typeof object === 'object') && (object instanceof type.instanceOf))) &&
        (!type.predicate  || type.predicate(object))) {

      if (explicit) {
        if (type.multi && type.representName) {
          state.tag = type.representName(object);
        } else {
          state.tag = type.tag;
        }
      } else {
        state.tag = '?';
      }

      if (type.represent) {
        style = state.styleMap[type.tag] || type.defaultStyle;

        if (_toString.call(type.represent) === '[object Function]') {
          _result = type.represent(object, style);
        } else if (_hasOwnProperty.call(type.represent, style)) {
          _result = type.represent[style](object, style);
        } else {
          throw new exception('!<' + type.tag + '> tag resolver accepts not "' + style + '" style');
        }

        state.dump = _result;
      }

      return true;
    }
  }

  return false;
}

// Serializes `object` and writes it to global `result`.
// Returns true on success, or false on invalid object.
//
function writeNode(state, level, object, block, compact, iskey, isblockseq) {
  state.tag = null;
  state.dump = object;

  if (!detectType(state, object, false)) {
    detectType(state, object, true);
  }

  var type = _toString.call(state.dump);
  var inblock = block;
  var tagStr;

  if (block) {
    block = (state.flowLevel < 0 || state.flowLevel > level);
  }

  var objectOrArray = type === '[object Object]' || type === '[object Array]',
      duplicateIndex,
      duplicate;

  if (objectOrArray) {
    duplicateIndex = state.duplicates.indexOf(object);
    duplicate = duplicateIndex !== -1;
  }

  if ((state.tag !== null && state.tag !== '?') || duplicate || (state.indent !== 2 && level > 0)) {
    compact = false;
  }

  if (duplicate && state.usedDuplicates[duplicateIndex]) {
    state.dump = '*ref_' + duplicateIndex;
  } else {
    if (objectOrArray && duplicate && !state.usedDuplicates[duplicateIndex]) {
      state.usedDuplicates[duplicateIndex] = true;
    }
    if (type === '[object Object]') {
      if (block && (Object.keys(state.dump).length !== 0)) {
        writeBlockMapping(state, level, state.dump, compact);
        if (duplicate) {
          state.dump = '&ref_' + duplicateIndex + state.dump;
        }
      } else {
        writeFlowMapping(state, level, state.dump);
        if (duplicate) {
          state.dump = '&ref_' + duplicateIndex + ' ' + state.dump;
        }
      }
    } else if (type === '[object Array]') {
      if (block && (state.dump.length !== 0)) {
        if (state.noArrayIndent && !isblockseq && level > 0) {
          writeBlockSequence(state, level - 1, state.dump, compact);
        } else {
          writeBlockSequence(state, level, state.dump, compact);
        }
        if (duplicate) {
          state.dump = '&ref_' + duplicateIndex + state.dump;
        }
      } else {
        writeFlowSequence(state, level, state.dump);
        if (duplicate) {
          state.dump = '&ref_' + duplicateIndex + ' ' + state.dump;
        }
      }
    } else if (type === '[object String]') {
      if (state.tag !== '?') {
        writeScalar(state, state.dump, level, iskey, inblock);
      }
    } else if (type === '[object Undefined]') {
      return false;
    } else {
      if (state.skipInvalid) return false;
      throw new exception('unacceptable kind of an object to dump ' + type);
    }

    if (state.tag !== null && state.tag !== '?') {
      // Need to encode all characters except those allowed by the spec:
      //
      // [35] ns-dec-digit    ::=  [#x30-#x39] /* 0-9 */
      // [36] ns-hex-digit    ::=  ns-dec-digit
      //                         | [#x41-#x46] /* A-F */ | [#x61-#x66] /* a-f */
      // [37] ns-ascii-letter ::=  [#x41-#x5A] /* A-Z */ | [#x61-#x7A] /* a-z */
      // [38] ns-word-char    ::=  ns-dec-digit | ns-ascii-letter | “-”
      // [39] ns-uri-char     ::=  “%” ns-hex-digit ns-hex-digit | ns-word-char | “#”
      //                         | “;” | “/” | “?” | “:” | “@” | “&” | “=” | “+” | “$” | “,”
      //                         | “_” | “.” | “!” | “~” | “*” | “'” | “(” | “)” | “[” | “]”
      //
      // Also need to encode '!' because it has special meaning (end of tag prefix).
      //
      tagStr = encodeURI(
        state.tag[0] === '!' ? state.tag.slice(1) : state.tag
      ).replace(/!/g, '%21');

      if (state.tag[0] === '!') {
        tagStr = '!' + tagStr;
      } else if (tagStr.slice(0, 18) === 'tag:yaml.org,2002:') {
        tagStr = '!!' + tagStr.slice(18);
      } else {
        tagStr = '!<' + tagStr + '>';
      }

      state.dump = tagStr + ' ' + state.dump;
    }
  }

  return true;
}

function getDuplicateReferences(object, state) {
  var objects = [],
      duplicatesIndexes = [],
      index,
      length;

  inspectNode(object, objects, duplicatesIndexes);

  for (index = 0, length = duplicatesIndexes.length; index < length; index += 1) {
    state.duplicates.push(objects[duplicatesIndexes[index]]);
  }
  state.usedDuplicates = new Array(length);
}

function inspectNode(object, objects, duplicatesIndexes) {
  var objectKeyList,
      index,
      length;

  if (object !== null && typeof object === 'object') {
    index = objects.indexOf(object);
    if (index !== -1) {
      if (duplicatesIndexes.indexOf(index) === -1) {
        duplicatesIndexes.push(index);
      }
    } else {
      objects.push(object);

      if (Array.isArray(object)) {
        for (index = 0, length = object.length; index < length; index += 1) {
          inspectNode(object[index], objects, duplicatesIndexes);
        }
      } else {
        objectKeyList = Object.keys(object);

        for (index = 0, length = objectKeyList.length; index < length; index += 1) {
          inspectNode(object[objectKeyList[index]], objects, duplicatesIndexes);
        }
      }
    }
  }
}

function dump$1(input, options) {
  options = options || {};

  var state = new State(options);

  if (!state.noRefs) getDuplicateReferences(input, state);

  var value = input;

  if (state.replacer) {
    value = state.replacer.call({ '': value }, '', value);
  }

  if (writeNode(state, 0, value, true, true)) return state.dump + '\n';

  return '';
}

var dump_1 = dump$1;

var dumper = {
	dump: dump_1
};

function renamed(from, to) {
  return function () {
    throw new Error('Function yaml.' + from + ' is removed in js-yaml 4. ' +
      'Use yaml.' + to + ' instead, which is now safe by default.');
  };
}


var Type                = type;
var Schema              = schema;
var FAILSAFE_SCHEMA     = failsafe;
var JSON_SCHEMA         = json;
var CORE_SCHEMA         = core;
var DEFAULT_SCHEMA      = _default;
var load                = loader.load;
var loadAll             = loader.loadAll;
var dump                = dumper.dump;
var YAMLException       = exception;

// Re-export all types in case user wants to create custom schema
var types = {
  binary:    binary,
  float:     float,
  map:       map,
  null:      _null,
  pairs:     pairs,
  set:       set,
  timestamp: timestamp,
  bool:      bool,
  int:       int,
  merge:     merge,
  omap:      omap,
  seq:       seq,
  str:       str
};

// Removed functions from JS-YAML 3.0.x
var safeLoad            = renamed('safeLoad', 'load');
var safeLoadAll         = renamed('safeLoadAll', 'loadAll');
var safeDump            = renamed('safeDump', 'dump');

var jsYaml = {
	Type: Type,
	Schema: Schema,
	FAILSAFE_SCHEMA: FAILSAFE_SCHEMA,
	JSON_SCHEMA: JSON_SCHEMA,
	CORE_SCHEMA: CORE_SCHEMA,
	DEFAULT_SCHEMA: DEFAULT_SCHEMA,
	load: load,
	loadAll: loadAll,
	dump: dump,
	YAMLException: YAMLException,
	types: types,
	safeLoad: safeLoad,
	safeLoadAll: safeLoadAll,
	safeDump: safeDump
};


return jsYaml;
})();
const I18N = {"de":{"_name":"Deutsch","days":["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],"days_short":["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],"months":["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],"months_short":["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],"states":{"on":"an","off":"aus","open":"offen","closed":"zu","opening":"öffnet","closing":"schließt","home":"zuhause","not_home":"weg","playing":"spielt","paused":"Pause","idle":"bereit","locked":"zu","unlocked":"offen","heat":"Heizen","cool":"Kühlen","auto":"Auto"},"sections":{"device":"Gerät","localization":"Sprache und Format","weather_temperature":"Wetter und Temperatur","home_page_entites_states":"Startseite · Entitätswerte","home_page_custom_buttons":"Startseite · eigene Buttons","home_page_general_settings":"Startseite · Allgemein","chips":"Chips","climate_settings":"Thermostat","climate_page_settings":"Klimaseite","water_heater_page_settings":"Warmwasserseite","humidifier_page_settings":"Luftbefeuchterseite","qrcode_settings":"QR-Code","hardware_buttons":"Hardware-Tasten","button_pages":"Buttonseiten · Allgemein","button_page_01":"Buttonseite 1","button_page_02":"Buttonseite 2","button_page_03":"Buttonseite 3","button_page_04":"Buttonseite 4","entities_pages":"Entitätenseiten · Allgemein","entities_page_01":"Entitätenseite 1","entities_page_02":"Entitätenseite 2","entities_page_03":"Entitätenseite 3","entities_page_04":"Entitätenseite 4","utitilities_page":"Hilfsprogramme (Energiefluss)","notifications":"Benachrichtigungen","screensaver_settings":"Bildschirmschoner","media_player_settings":"Mediaplayer","entity_details_pages_settings":"Detailseiten","versioning":"Versionen","advanced_settings":"Erweitert"},"blueprint_rules":[["Left hardware button","g","Linke Taste"],["Right hardware button","g","Rechte Taste"],["Hardware Buttons","g","Hardware-Tasten"],["Activate relay (\\d) local fallback - Enable/Disable","g","Relais $1 · lokaler Fallback"],["Relay (\\d)","g","Relais $1"],["Outdoor Temperature Sensor","g","Außentemperatur"],["Indoor Temperature Sensor","g","Innentemperatur"],["NSPanel Temperature Sensor","g","Panel-Temperatursensor"],["Calibration Reference","g","Kalibrier-Referenz"],["Home [Pp]age","g","Startseite"],["Climate page","g","Klimaseite"],["Water heater page","g","Warmwasserseite"],["Humidifier page","g","Luftbefeuchterseite"],["Utilities [Pp]age","g","Hilfsprogramme"],["Button page (\\d)","g","Buttonseite $1"],["Entity page (\\d)","g","Entitätenseite $1"],["Weather pages","g","Wetterseiten"],["Entity State","g","Wert"],["Custom [Bb]utton","g","Eigener Button"],["Icon color","g","Icon-Farbe"],["Text color","g","Textfarbe"],["Require confirmation","g","Bestätigung verlangen"],["[Cc]ustom hold action","g","eigene Halte-Aktion"],["Hold action","g","Halte-Aktion"],["[Cc]ustom action","g","eigene Aktion"],["double click action","g","Doppelklick-Aktion"],["hold assignment","g","Halten"],["State Indicator Entity","g","Status-Entität"],["State Value","g","Zustandswert"],["Bar color when On","g","Balkenfarbe wenn an"],["Bar color when Off","g","Balkenfarbe wenn aus"],["Always Show Bar","g","Balken immer zeigen"],["Visibility Pages","g","Sichtbar auf Seiten"],["Labels Pages","g","Beschriftung auf Seiten"],["Group (\\d)","g","Gruppe $1"],["Value (\\d)","g","Wert $1"],["Main Line Direction Reference","g","Hauptleitung · Richtungs-Referenz"],["Main Line Direction Inverted","g","Hauptleitung · Richtung umgekehrt"],["Line Direction Reference","g","Richtungs-Referenz"],["Line Direction Inverted","g","Richtung umgekehrt"],["Cursor Width","g","Cursorbreite"],["Grid","g","Netz"],["Label text","g","Beschriftung"],["Label icon","g","Beschriftungs-Icon"],["Label type","g","Beschriftungsart"],["Page title","g","Seitentitel"],["Visibility","g","Sichtbarkeit"],["[Ff]ont size","g","Schriftgröße"],["Background color","g","Hintergrundfarbe"],["Display time","g","Uhrzeit anzeigen"],["Wake-up sensors","g","Aufweck-Sensoren"],["Entity override","g","Entität überschreiben"],["Date Format","g","Datumsformat"],["Time Format","g","Zeitformat"],["Temperature Unit","g","Temperatureinheit"],["System settings - ","g",""],["Decimal Separator","g","Dezimaltrennzeichen"],["Weather entity from HA","g","Wetter-Entität"],["Show maximum temperature first","g","Höchstwert zuerst"],["Compact unit display","g","Einheiten kompakt"],["Sun position","g","Sonnenstand"],["\\(REQUIRED\\)","g","(Pflicht)"],["\\(Optional\\)","g","(optional)"],["Graph minimum","g","Grafik Minimum"],["Graph maximum","g","Grafik Maximum"],["Graph","g","Grafik"],["Inverted","g","umgekehrt"],["Title","g","Titel"],["Label","g","Beschriftung"],["Entity","g","Entität"],["Color","g","Farbe"],["Row (\\d)","g","Zeile $1"],["Screen saver","g","Bildschirmschoner"],["Notification read","g","Benachrichtigung gelesen"],["Notification unread","g","Benachrichtigung ungelesen"],["Show utilities icon on Startseite","g","Hilfsprogramme-Icon auf der Startseite"],["Lead time","g","Vorlaufzeit"],["Calendar chips","g","Kalender-Chips"],[" - ","g"," · "]],"app.title":"NSPanel Editor","bar.automation":"Automation","bar.language":"Sprache","bar.discard":"Verwerfen","bar.save":"Speichern","status.saved":"Gespeichert","status.unsaved":"Ungespeicherte Änderungen","status.new":"Neu – nicht gespeichert","msg.loading":"Lade Daten aus Home Assistant …","msg.bp_missing_title":"Blueprint nicht gefunden","msg.bp_missing_text":"Der Editor braucht den Blueprint von NSPanel Easy in deinem Home Assistant.","msg.bp_import":"Blueprint jetzt importieren,","msg.bp_reload":"danach diese Seite neu laden.","msg.load_error":"Fehler beim Laden","note.preview":"Positionen aus den Display-Layouts von NSPanel Easy für jedes Modell. Werte und Zustände sind live aus deinem Home Assistant.","yaml.summary":"YAML, Import und Sicherungen","yaml.copy":"YAML kopieren","yaml.paste":"YAML einfügen","yaml.backups":"Sicherungen dieser Automation","yaml.backups_hint":"Vor jedem Speichern legt der Editor eine Sicherung in diesem Browser an (die letzten 10).","yaml.no_backups":"Noch keine Sicherungen.","yaml.load_backup":"Laden","dlg.title":"YAML einfügen","dlg.text":"Eine komplette Automation oder nur die Einträge unter input:. Die Werte ersetzen die aktuellen – gespeichert wird erst mit „Speichern“.","dlg.cancel":"Abbrechen","dlg.ok":"Übernehmen","dlg.placeholder":"alias: NSPanel Wohnzimmer\nuse_blueprint:\n  path: edwardtfn/nspanel_easy_blueprint.yaml\n  input:\n    …","toast.load_failed":"Automation konnte nicht geladen werden: {0}","toast.need_device":"Bitte zuerst unter „Allgemein“ das NSPanel-Gerät wählen.","toast.saved":"Gespeichert – Home Assistant lädt die Automation neu.","toast.save_failed":"Speichern fehlgeschlagen: {0}","toast.backup_loaded":"Sicherung geladen – mit „Speichern“ übernehmen.","toast.copied":"YAML kopiert","toast.copy_failed":"Kopieren nicht möglich – bitte markieren und kopieren.","toast.imported":"{0} Einträge übernommen","toast.unknown":"unbekannt: {0}","confirm.discard":"Ungespeicherte Änderungen verwerfen?","err.yaml":"YAML-Fehler: {0} (Zeile {1})","err.no_content":"Kein gültiger Inhalt.","auto.new_option":"＋ Neue NSPanel-Automation","auto.new_suffix":"(neu)","auto.default_alias":"NSPanel {0}","nav.home":"Startseite","nav.bp":"Buttonseiten","nav.ep":"Entitätenseiten","nav.more":"Weitere Seiten","nav.all":"Alle Einstellungen","nav.general":"Allgemein","nav.hint_home":"Tippe auf Uhrzeit, Chips, Werte oder Buttons.","nav.hint_all":"Alle {0} Felder des Blueprints nach Bereichen. Die Zahl zeigt, wie viele gesetzt sind.","nav.page":"Seite {0}","nav.live":"Live-Zustände","more.cl":"Klima","more.wh":"Warmwasser","more.hu":"Luftbefeuchter","more.ut":"Hilfsprogramme","more.qr":"QR-Code","more.no":"Benachrichtigung","more.ss":"Bildschirmschoner","page.climate":"Klimaseite","page.water_heater":"Warmwasserseite","page.humidifier":"Luftbefeuchterseite","field.default":"Standard","field.default_val":"Standard: {0}","field.default_suffix":"(Standard)","field.pick_device":"– Gerät wählen –","field.devices_hint":"Alle ESPHome-Geräte; NSPanels stehen oben.","field.icon_hint":"Name von materialdesignicons.com mit „mdi:“ davor.","field.icon_entity":"Leer = Icon der Entität.","field.entities_hint":"Eine Entität pro Zeile.","field.action_hint":"Aktionen als YAML, wie im Automationen-Editor von HA.","field.hours":"Stunden","field.minutes":"Minuten","field.seconds":"Sekunden","field.entity_search":"Entität suchen …","field.entity_missing":"Diese Entität gibt es in Home Assistant nicht.","field.entity_none":"Keine passende Entität gefunden.","field.entity_more":"{0} weitere – weitertippen, um einzugrenzen.","field.entity_filter":"Nur: {0}","field.all_fields":"Alle Felder: {0}","opt.dot":"Punkt (21.5)","opt.comma":"Komma (21,5)","opt.active_only":"Nur wenn aktiv","opt.always":"Immer","opt.never":"Nie","opt.left":"Links","opt.center":"Mitte","opt.right":"Rechts","opt.default":"Standard","opt.custom_action":"Eigene Aktion","prev.weather":"Wetter","prev.outdoor":"Außen","prev.value":"Wert {0}","prev.page_title":"Titel Seite {0}","prev.entity_page_title":"Titel Entitätenseite {0}","prev.row":"Zeile {0}","prev.relay":"Relais {0}","prev.thermostat":"Thermostat","prev.water":"Warmwasser","prev.humid":"Luftbefeuchter","prev.notif_title":"Waschmaschine","prev.notif_text":"Beispiel: Die Wäsche ist fertig. Bitte ausräumen.","prev.saver_off":"Display aus – Uhrzeit im Bildschirmschoner ist deaktiviert","common.entity":"Entität","common.text_color":"Textfarbe","common.show":"Anzeigen","common.font_size":"Schriftgröße","common.icon":"Icon","common.icon_color":"Icon-Farbe","common.color":"Farbe","common.title":"Titel","common.confirm":"Vor dem Auslösen nachfragen","common.heading":"Überschrift","common.label":"Beschriftung","common.align":"Werte ausrichten","common.calib_ref":"Referenzsensor zum Kalibrieren","common.date_format":"Datumsformat","common.time_format":"Uhrzeitformat","common.fallback":"Lokaler Fallback: Taste schaltet das Relais, wenn HA nicht erreichbar ist","common.field":"Feld {0}","common.state_entity":"Status-Entität (optional)","hw.title_left":"Linke Hardware-Taste","hw.title_right":"Rechte Hardware-Taste","hw.sub":"Ohne Entität schaltet sie Relais {0}.","hw.label_type":"Beschriftung als","hw.label":"Beschriftung (max. 10 Zeichen)","hw.label_icon":"Beschriftungs-Icon","hw.click":"Eigene Aktion beim Klicken","hw.double":"Aktion beim Doppelklick","hw.hold":"Gedrückt halten","hw.hold_action":"Eigene Aktion beim Halten","hw.bar_on":"Balkenfarbe wenn an (beide Tasten)","hw.bar_off":"Balkenfarbe wenn aus (beide Tasten)","clock.title":"Uhrzeit und Datum","clock.sub":"Format und Farben auf der Startseite","clock.time_color":"Farbe Uhrzeit","clock.date_color":"Farbe Datum","weather.title":"Wetter","weather.sub":"Wettersymbol und Vorhersageseiten","weather.entity":"Wetter-Entität","weather.max_first":"Vorhersage: Höchstwert zuerst","outdoor.title":"Außentemperatur","outdoor.sub":"Wert neben dem Wettersymbol","outdoor.sensor":"Temperatursensor","indoor.title":"Innentemperatur","indoor.sub":"Ohne Sensor zeigt das Panel seinen eigenen Wert.","indoor.sensor":"Sensor oder Thermostat","relay.title":"Chip Relais {0}","relay.sub":"Erscheint oben links, wenn Relais {0} an ist.","relay.override":"Entität überschreiben (optional)","climate.title_chip":"Thermostat","climate.title_page":"Klimaseite","climate.sub":"Klima-Chip oben und Klimaseite","climate.entity":"Thermostat-Entität","climate.entity_hint":"Für lokale Regelung den Thermostat des Panels selbst wählen.","climate.chip_vis":"Klima-Chip anzeigen","climate.embedded":"Eingebauter Thermostat – Entität überschreiben","climate.embedded_hint":"Nur nötig, wenn die Entität umbenannt wurde (z. B. _2).","climate.use_ref":"Eingebauter Thermostat regelt auf den Referenzsensor","climate.btn_size":"Icon-Größe der Klima-Buttons","chip.title":"Chip {0}","chip.sub":"Statussymbol oben, erscheint wenn die Entität aktiv ist","chip.inverted":"Umkehren: zeigen, wenn inaktiv","chip.size":"Icon-Größe aller Chips","chip.lead":"Vorlaufzeit für Kalender-Chips","val.title":"Entitätswert {0}","val.sub_top":"Steht oben rechts in der Statusleiste.","val.sub_left":"Zeile links auf der Startseite","val.graph":"Verlauf als Grafik öffnen","val.graph_min":"Grafik Minimum","val.graph_max":"Grafik Maximum","cb.title":"Startseiten-Button {0}","cb.sub7":"Feldname der Entität ist hier „alarm“.","cb.sub":"Schnellzugriff rechts auf der Startseite","cb.size":"Icon-Größe aller Buttons","qr.title":"QR-Code","qr.sub":"Button und Seite, z. B. für Gäste-WLAN","qr.entity":"Inhalt aus Entität","qr.value":"Fester Inhalt","qr.value_hint":"Für WLAN: WIFI:S:Name;T:WPA;P:Passwort;;","qr.icon":"Button-Icon","qr.color":"Button-Farbe","ents.title":"Button Entitätenseiten","ents.sub":"Öffnet die vier Entitätenseiten","ents.show_icons":"Icons der Entitäten zeigen","util.title":"Hilfsprogramme","util.sub":"Energiefluss-Seite (Haus, Netz, bis zu 6 Gruppen)","util.enabled":"Icon auf der Startseite zeigen","notif.title":"Benachrichtigungen","notif.sub":"Symbol erscheint, wenn eine Benachrichtigung ans Panel geschickt wurde","notif.read":"Farbe gelesen","notif.unread":"Farbe ungelesen","bpt.title":"Buttonseite {0}","bpt.sub":"Überschrift und Icon-Größe","bpt.size":"Icon-Größe aller Buttonseiten","bpt.tap":"Verhalten beim Antippen","bpt.unavail":"Aussehen nicht verfügbarer Buttons","bp.title":"Buttonseite {0} · Button {1}","bp.state_entity_hint":"Zeigt den Zustand einer anderen Entität an.","bp.state_value":"Zustand für „an“ (optional)","bp.state_value_hint":"z. B. heat oder home","bp.action":"Eigene Aktion beim Antippen","ept.title":"Entitätenseite {0}","ep.title":"Entitätenseite {0} · Zeile {1}","modes.title":"Betriebsarten","modes.wh":"Die Leiste zeigt automatisch, was der Warmwasserbereiter kann. Dafür gibt es keine Einstellung.","modes.cl":"Die Leiste zeigt automatisch die Modi deines Thermostats (Heizen, Kühlen, Aus …). Dafür gibt es keine Einstellung.","clb.title_left":"Klimaseite · Button links","clb.title_right":"Klimaseite · Button rechts","clb.sub":"Eigener Button auf allen Klimaseiten","clb.hold":"Aktion beim Gedrückthalten","clb.size":"Icon-Größe beider Buttons","cv.title":"{0} · Wert {1}","cv.sub":"Zeile unter dem aktuellen Wert","whhead.text":"Die Seite öffnet sich, wenn du einen Button mit einer water_heater-Entität antippst. Kopf, Temperatur und Sollwert kommen von dieser Entität.","huhead.text":"Die Seite öffnet sich, wenn du einen Button mit einer humidifier-Entität antippst. Feuchte und Sollwert kommen von dieser Entität.","ut.head_title":"Hilfsprogramme · Kopf","ut.head_sub":"Titel der Energiefluss-Seite","ut.head_icon":"Titel-Icon","ut.cursor":"Breite der Fluss-Markierung","ut.home_icon":"Startseiten-Icon","ut.home_icon_color":"Startseiten-Icon-Farbe","ut.node_title":"Hilfsprogramme · {0}","ut.group":"Gruppe {0}","ut.grid":"Netz","ut.house":"Haus","ut.v1":"Wert 1 (z. B. Leistung)","ut.v2":"Wert 2 (z. B. Energie heute)","ut.line_ref":"Richtungs-Referenz (Sensor mit +/−)","ut.line_inv":"Richtung umkehren","ut.main_ref":"Hauptleitung · Richtungs-Referenz","ut.main_inv":"Hauptleitung · Richtung umkehren","ut.group_sub":"Knoten im Energiefluss, z. B. PV, Speicher, Wallbox","ss.title":"Bildschirmschoner","ss.sub":"Erscheint nach einiger Zeit ohne Berührung","ss.show_time":"Uhrzeit anzeigen","ss.font":"Schriftgröße der Uhrzeit","ss.font_color":"Farbe der Uhrzeit","ss.bg":"Hintergrundfarbe","ss.wake":"Aufweck-Sensoren","ss.wake_hint":"z. B. Bewegungsmelder im Flur","sec.device":"Gerät","sec.sub":"{0} Felder · Bezeichnungen aus dem Blueprint übersetzt","gen.title":"Allgemein","gen.alias":"Name der Automation","gen.description":"Beschreibung","gen.device":"NSPanel-Gerät","gen.temp_unit":"Temperatureinheit","gen.decimal":"Dezimaltrennzeichen","gen.compact":"Einheiten kompakt anzeigen","gen.fb_on":"Standard-Iconfarbe wenn an","gen.fb_off":"Standard-Iconfarbe wenn aus","model.label":"Panel-Modell","model.auto":"Automatisch: {0}","model.eu":"NSPanel EU","model.us":"NSPanel US (hochkant)","model.usl":"NSPanel US quer","model.usll":"NSPanel US quer, Tasten links"},"en":{"_name":"English","days":["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"days_short":["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],"months":["January","February","March","April","May","June","July","August","September","October","November","December"],"months_short":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"states":{},"sections":{},"blueprint_rules":[],"app.title":"NSPanel Editor","bar.automation":"Automation","bar.language":"Language","bar.discard":"Discard","bar.save":"Save","status.saved":"Saved","status.unsaved":"Unsaved changes","status.new":"New – not saved","msg.loading":"Loading data from Home Assistant …","msg.bp_missing_title":"Blueprint not found","msg.bp_missing_text":"The editor needs the NSPanel Easy blueprint in your Home Assistant.","msg.bp_import":"Import the blueprint now,","msg.bp_reload":"then reload this page.","msg.load_error":"Error while loading","note.preview":"Positions from the NSPanel Easy display layouts for every model. Values and states are live from your Home Assistant.","yaml.summary":"YAML, import and backups","yaml.copy":"Copy YAML","yaml.paste":"Paste YAML","yaml.backups":"Backups of this automation","yaml.backups_hint":"Before every save the editor keeps a backup in this browser (the last 10).","yaml.no_backups":"No backups yet.","yaml.load_backup":"Load","dlg.title":"Paste YAML","dlg.text":"A complete automation or only the entries under input:. The values replace the current ones – nothing is stored until you press Save.","dlg.cancel":"Cancel","dlg.ok":"Apply","dlg.placeholder":"alias: NSPanel Living room\nuse_blueprint:\n  path: edwardtfn/nspanel_easy_blueprint.yaml\n  input:\n    …","toast.load_failed":"Could not load the automation: {0}","toast.need_device":"Please choose the NSPanel device under “General” first.","toast.saved":"Saved – Home Assistant reloads the automation.","toast.save_failed":"Saving failed: {0}","toast.backup_loaded":"Backup loaded – press Save to apply it.","toast.copied":"YAML copied","toast.copy_failed":"Copying not possible – please select and copy.","toast.imported":"{0} entries applied","toast.unknown":"unknown: {0}","confirm.discard":"Discard unsaved changes?","err.yaml":"YAML error: {0} (line {1})","err.no_content":"No valid content.","auto.new_option":"＋ New NSPanel automation","auto.new_suffix":"(new)","auto.default_alias":"NSPanel {0}","nav.home":"Home","nav.bp":"Button pages","nav.ep":"Entity pages","nav.more":"More pages","nav.all":"All settings","nav.general":"General","nav.hint_home":"Tap the clock, chips, values or buttons.","nav.hint_all":"All {0} blueprint fields by section. The number shows how many are set.","nav.page":"Page {0}","nav.live":"Live states","more.cl":"Climate","more.wh":"Water heater","more.hu":"Humidifier","more.ut":"Utilities","more.qr":"QR code","more.no":"Notification","more.ss":"Screensaver","page.climate":"Climate page","page.water_heater":"Water heater page","page.humidifier":"Humidifier page","field.default":"Default","field.default_val":"Default: {0}","field.default_suffix":"(default)","field.pick_device":"– choose device –","field.devices_hint":"All ESPHome devices; NSPanels are listed first.","field.icon_hint":"Name from materialdesignicons.com with “mdi:” in front.","field.icon_entity":"Empty = the entity's icon.","field.entities_hint":"One entity per line.","field.action_hint":"Actions as YAML, as in Home Assistant's automation editor.","field.hours":"Hours","field.minutes":"Minutes","field.seconds":"Seconds","field.entity_search":"Search entity …","field.entity_missing":"This entity does not exist in Home Assistant.","field.entity_none":"No matching entities.","field.entity_more":"{0} more – keep typing to narrow down.","field.entity_filter":"Only: {0}","field.all_fields":"All fields: {0}","opt.dot":"Dot (21.5)","opt.comma":"Comma (21,5)","opt.active_only":"Only when active","opt.always":"Always","opt.never":"Never","opt.left":"Left","opt.center":"Center","opt.right":"Right","opt.default":"Default","opt.custom_action":"Custom action","prev.weather":"Weather","prev.outdoor":"Outdoor","prev.value":"Value {0}","prev.page_title":"Title page {0}","prev.entity_page_title":"Title entity page {0}","prev.row":"Row {0}","prev.relay":"Relay {0}","prev.thermostat":"Thermostat","prev.water":"Water heater","prev.humid":"Humidifier","prev.notif_title":"Washing machine","prev.notif_text":"Example: The laundry is done. Please unload.","prev.saver_off":"Display off – time on the screensaver is disabled","common.entity":"Entity","common.text_color":"Text color","common.show":"Show","common.font_size":"Font size","common.icon":"Icon","common.icon_color":"Icon color","common.color":"Color","common.title":"Title","common.confirm":"Ask before triggering","common.heading":"Heading","common.label":"Label","common.align":"Align values","common.calib_ref":"Reference sensor for calibration","common.date_format":"Date format","common.time_format":"Time format","common.fallback":"Local fallback: the key switches the relay when Home Assistant is unreachable","common.field":"Field {0}","common.state_entity":"State indicator entity (optional)","hw.title_left":"Left hardware button","hw.title_right":"Right hardware button","hw.sub":"Without an entity it switches relay {0}.","hw.label_type":"Label as","hw.label":"Label (max. 10 characters)","hw.label_icon":"Label icon","hw.click":"Custom action on click","hw.double":"Action on double click","hw.hold":"Press and hold","hw.hold_action":"Custom action on hold","hw.bar_on":"Bar color when on (both buttons)","hw.bar_off":"Bar color when off (both buttons)","clock.title":"Time and date","clock.sub":"Format and colors on the home page","clock.time_color":"Time color","clock.date_color":"Date color","weather.title":"Weather","weather.sub":"Weather icon and forecast pages","weather.entity":"Weather entity","weather.max_first":"Forecast: maximum first","outdoor.title":"Outdoor temperature","outdoor.sub":"Value next to the weather icon","outdoor.sensor":"Temperature sensor","indoor.title":"Indoor temperature","indoor.sub":"Without a sensor the panel shows its own reading.","indoor.sensor":"Sensor or thermostat","relay.title":"Relay {0} chip","relay.sub":"Shown top left while relay {0} is on.","relay.override":"Override entity (optional)","climate.title_chip":"Thermostat","climate.title_page":"Climate page","climate.sub":"Climate chip at the top and climate page","climate.entity":"Thermostat entity","climate.entity_hint":"For local control choose the panel's own thermostat.","climate.chip_vis":"Show climate chip","climate.embedded":"Embedded thermostat – override entity","climate.embedded_hint":"Only needed if the entity was renamed (e.g. _2).","climate.use_ref":"Embedded thermostat regulates on the reference sensor","climate.btn_size":"Icon size of the climate buttons","chip.title":"Chip {0}","chip.sub":"Status icon at the top, shown while the entity is active","chip.inverted":"Invert: show while inactive","chip.size":"Icon size of all chips","chip.lead":"Lead time for calendar chips","val.title":"Entity value {0}","val.sub_top":"Sits top right in the status bar.","val.sub_left":"Line on the left of the home page","val.graph":"Open history as a graph","val.graph_min":"Graph minimum","val.graph_max":"Graph maximum","cb.title":"Home button {0}","cb.sub7":"The entity field is called “alarm” here.","cb.sub":"Quick access on the right of the home page","cb.size":"Icon size of all buttons","qr.title":"QR code","qr.sub":"Button and page, e.g. for guest Wi-Fi","qr.entity":"Content from entity","qr.value":"Fixed content","qr.value_hint":"For Wi-Fi: WIFI:S:Name;T:WPA;P:Password;;","qr.icon":"Button icon","qr.color":"Button color","ents.title":"Entity pages button","ents.sub":"Opens the four entity pages","ents.show_icons":"Show the entities' icons","util.title":"Utilities","util.sub":"Energy flow page (house, grid, up to 6 groups)","util.enabled":"Show the icon on the home page","notif.title":"Notifications","notif.sub":"Icon appears when a notification was sent to the panel","notif.read":"Color when read","notif.unread":"Color when unread","bpt.title":"Button page {0}","bpt.sub":"Heading and icon size","bpt.size":"Icon size on all button pages","bpt.tap":"Tap behavior","bpt.unavail":"Look of unavailable buttons","bp.title":"Button page {0} · button {1}","bp.state_entity_hint":"Shows the state of another entity.","bp.state_value":"State that means “on” (optional)","bp.state_value_hint":"e.g. heat or home","bp.action":"Custom action on tap","ept.title":"Entity page {0}","ep.title":"Entity page {0} · row {1}","modes.title":"Operation modes","modes.wh":"The bar automatically shows what the water heater supports. There is no setting for it.","modes.cl":"The bar automatically shows your thermostat's modes (heat, cool, off …). There is no setting for it.","clb.title_left":"Climate page · left button","clb.title_right":"Climate page · right button","clb.sub":"Custom button on all climate pages","clb.hold":"Action on press and hold","clb.size":"Icon size of both buttons","cv.title":"{0} · value {1}","cv.sub":"Line below the current value","whhead.text":"This page opens when you tap a button with a water_heater entity. Header, temperature and setpoint come from that entity.","huhead.text":"This page opens when you tap a button with a humidifier entity. Humidity and setpoint come from that entity.","ut.head_title":"Utilities · header","ut.head_sub":"Title of the energy flow page","ut.head_icon":"Title icon","ut.cursor":"Width of the flow marker","ut.home_icon":"Home page icon","ut.home_icon_color":"Home page icon color","ut.node_title":"Utilities · {0}","ut.group":"Group {0}","ut.grid":"Grid","ut.house":"House","ut.v1":"Value 1 (e.g. power)","ut.v2":"Value 2 (e.g. energy today)","ut.line_ref":"Direction reference (sensor with +/−)","ut.line_inv":"Reverse direction","ut.main_ref":"Main line · direction reference","ut.main_inv":"Main line · reverse direction","ut.group_sub":"Node in the energy flow, e.g. PV, battery, wallbox","ss.title":"Screensaver","ss.sub":"Appears after a while without touch","ss.show_time":"Show the time","ss.font":"Font size of the time","ss.font_color":"Color of the time","ss.bg":"Background color","ss.wake":"Wake-up sensors","ss.wake_hint":"e.g. a motion sensor in the hallway","sec.device":"Device","sec.sub":"{0} fields","gen.title":"General","gen.alias":"Automation name","gen.description":"Description","gen.device":"NSPanel device","gen.temp_unit":"Temperature unit","gen.decimal":"Decimal separator","gen.compact":"Compact unit display","gen.fb_on":"Default icon color when on","gen.fb_off":"Default icon color when off","model.label":"Panel model","model.auto":"Auto: {0}","model.eu":"NSPanel EU","model.us":"NSPanel US (portrait)","model.usl":"NSPanel US landscape","model.usll":"NSPanel US landscape, buttons left"}};
const LAYOUTS = {"landscape":{"size":[480,320],"pages":{"home":{"time":[246,45,168,62],"indr_temp":[50,150,147,40],"outdoor_temp":[120,45,125,65],"date":[121,110,293,30],"weather":[20,45,100,100],"value01":[42,196,150,25],"left_bt_text":[47,288,120,20],"right_bt_text":[288,288,120,20],"chip_relay1":[13,2,30,30],"chip_relay2":[42,2,30,30],"chip_climate":[71,2,30,30],"chip01":[100,2,30,30],"chip02":[129,2,30,30],"chip03":[158,2,30,30],"chip04":[187,2,30,30],"chip05":[216,2,30,30],"chip06":[245,2,30,30],"chip07":[274,2,30,30],"value01_icon":[15,196,25,25],"value04":[303,2,119,30],"value04_icon":[422,2,30,30],"value02_icon":[15,224,25,25],"value02":[42,224,150,25],"wifi_icon":[422,62,30,30],"indr_temp_icon":[15,150,35,40],"bt_notific":[255,230,45,42],"bt_qrcode":[305,230,45,42],"bt_entities":[355,230,45,42],"button07":[405,230,45,42],"meridiem":[414,92,40,20],"button01":[304,140,45,42],"button02":[354,140,45,42],"button03":[404,140,45,42],"button04":[305,185,45,42],"button05":[355,185,45,42],"button06":[405,185,45,42],"bt_utilities":[205,230,45,42],"value03_icon":[15,252,25,25],"value03":[42,252,150,25],"bt_icon":[422,32,30,30]},"buttonpage01":{"page_label":[10,0,300,30],"page_index":[190,300,100,20],"button_back":[385,0,95,45],"button01pic":[17,65,100,100],"button02pic":[124,65,100,100],"button03pic":[231,65,100,100],"button04pic":[338,65,100,100],"button05pic":[17,196,100,100],"button06pic":[124,196,100,100],"button07pic":[231,196,100,100],"button08pic":[338,196,100,100],"button01text":[26,116,82,40],"button02text":[133,116,82,40],"button03text":[240,116,82,40],"button04text":[347,116,82,40],"button05text":[26,246,82,40],"button06text":[133,246,82,40],"button07text":[240,246,82,40],"button08text":[347,246,82,40],"button01icon":[16,69,48,48],"button02icon":[123,69,48,48],"button03icon":[230,69,48,48],"button04icon":[337,69,48,48],"button05icon":[16,200,48,48],"button06icon":[123,200,48,48],"button07icon":[230,200,48,48],"button08icon":[337,200,48,48],"button01bri":[63,75,48,30],"button02bri":[170,75,48,30],"button03bri":[277,75,48,30],"button04bri":[384,75,48,30],"button05bri":[63,206,48,30],"button06bri":[170,206,48,30],"button07bri":[277,206,48,30],"button08bri":[384,206,48,30],"button01":[17,65,100,100],"button02":[124,65,100,100],"button03":[231,65,100,100],"button04":[338,65,100,100],"button05":[17,196,100,100],"button06":[124,196,100,100],"button07":[231,196,100,100],"button08":[338,196,100,100],"chip_relay1":[13,2,30,30],"chip_relay2":[42,2,30,30],"chip_climate":[71,2,30,30],"chip01":[100,2,30,30],"chip02":[129,2,30,30],"chip03":[158,2,30,30],"chip04":[187,2,30,30],"chip05":[216,2,30,30],"chip06":[245,2,30,30],"chip07":[274,2,30,30],"label_chips":[10,33,300,30]},"entitypage01":{"value01_label":[50,55,270,28],"value05_label":[50,178,270,28],"value04_label":[50,148,270,28],"value02_label":[50,87,270,28],"value03_label":[50,118,270,28],"page_label":[10,0,300,30],"value06_label":[50,208,270,28],"value07_label":[50,238,270,28],"value08_label":[50,268,270,28],"value01_icon":[15,55,28,28],"value02_icon":[15,87,28,28],"value03_icon":[15,118,28,28],"value04_icon":[15,148,28,28],"value05_icon":[15,178,28,28],"value06_icon":[15,208,28,28],"value07_icon":[15,238,28,28],"value08_icon":[15,268,28,28],"value01":[330,55,120,28],"value02":[330,87,120,28],"value03":[330,118,120,28],"value04":[330,148,120,28],"value05":[330,178,120,28],"value06":[330,208,120,28],"value07":[330,238,120,28],"value08":[330,268,120,28],"button_back":[385,0,95,48],"page_index":[190,300,100,20]},"climate":{"current_temp":[84,47,314,55],"decrease_temp":[34,190,55,55],"increase_temp":[360,190,55,55],"page_label":[48,8,300,30],"slider_high":[97,192,261,25],"target_icon":[12,8,35,35],"value01_icon":[29,111,30,30],"value01":[60,111,70,30],"value02_icon":[135,111,30,30],"value02":[166,111,70,30],"value03_icon":[241,111,30,30],"value03":[272,111,70,30],"value04_icon":[348,111,30,30],"value04":[378,111,70,30],"button01":[2,245,66,66],"button02":[68,245,66,66],"button03":[134,245,66,66],"button04":[200,245,66,66],"button05":[266,245,66,66],"button06":[332,245,66,66],"button07":[398,245,66,66],"button08":[30,56,45,45],"button09":[408,56,45,45],"target_high":[291,151,125,40],"button_back":[385,0,95,48],"slider_low":[97,217,261,25],"target_low":[34,151,125,40],"climateslider":[97,205,261,25],"preset_button":[205,146,45,45],"fan_button":[251,146,40,45]},"water_heater":{"current_temp":[84,47,314,55],"decrease_temp":[34,190,55,55],"increase_temp":[360,190,55,55],"page_label":[48,8,300,30],"target_icon":[12,8,35,35],"value01_icon":[29,111,30,30],"value01":[60,111,70,30],"value02_icon":[135,111,30,30],"value02":[166,111,70,30],"value03_icon":[241,111,30,30],"value03":[272,111,70,30],"value04_icon":[348,111,30,30],"value04":[378,111,70,30],"button01":[6,264,45,45],"button02":[63,264,45,45],"button03":[120,264,45,45],"button04":[177,264,45,45],"button05":[234,264,45,45],"button06":[291,264,45,45],"button07":[348,264,45,45],"button08":[405,264,45,45],"button_back":[385,0,95,48],"slider":[97,205,261,25],"target":[303,163,125,40]},"utilities":{"button_back":[385,0,95,40],"title_icon":[12,8,35,35],"title":[48,8,300,30],"home_icon":[338,145,48,48],"home_label":[380,140,70,20],"home":[380,160,70,20],"homeb":[380,180,70,20],"home_line":[120,171,210,4],"grid_icon":[71,145,48,48],"grid_label":[4,140,70,20],"grid":[4,160,70,20],"gridb":[4,180,70,20],"group01_icon":[71,55,48,48],"group01_label":[63,40,70,20],"group01":[4,60,70,20],"group01b":[4,80,70,20],"group01_line":[92,106,4,40],"group02_icon":[71,235,48,48],"group02_label":[63,280,70,20],"group02":[4,240,70,20],"group02b":[4,260,70,20],"group02_line":[92,194,4,40],"group03_icon":[202,55,48,48],"group03_label":[194,40,70,20],"group03":[230,118,70,20],"group03b":[230,138,70,20],"group03_line":[223,105,4,66],"group04_icon":[202,235,48,48],"group04_label":[194,280,70,20],"group04":[230,205,70,20],"group04b":[230,185,70,20],"group04_line":[223,174,4,61],"group05_icon":[338,55,48,48],"group05_label":[329,40,70,20],"group05":[380,60,70,20],"group05b":[380,80,70,20],"group05_line":[360,105,4,40],"group06_icon":[338,235,48,48],"group06_label":[329,280,70,20],"group06":[380,240,70,20],"group06b":[380,260,70,20],"group06_line":[360,195,4,40]},"qrcode":{"button_back":[385,0,95,48],"qr":[135,70,180,180],"icon_state":[12,8,35,35],"page_label":[48,8,300,30]},"notification":{"notifi_text01":[17,60,398,150],"notifi_label":[17,7,300,42],"button_back":[385,0,95,48],"bt_accept":[72,222,100,68],"bt_clear":[245,222,100,68]},"screensaver":{"text":[0,45,450,230],"chip_relay1":[13,2,30,30],"chip_relay2":[42,2,30,30],"chip_climate":[71,2,30,30],"chip01":[100,2,30,30],"chip02":[129,2,30,30],"chip03":[158,2,30,30],"chip04":[187,2,30,30],"chip05":[216,2,30,30],"chip06":[245,2,30,30],"chip07":[274,2,30,30],"time_hour":[0,45,450,115],"time_minute":[0,160,450,115],"time_meridiem":[0,275,450,45]}}},"portrait":{"size":[320,480],"pages":{"home":{"time":[100,50,171,62],"indr_temp":[191,157,117,40],"outdoor_temp":[15,256,145,65],"date":[0,117,271,30],"weather":[20,154,100,100],"value01":[188,201,131,25],"left_bt_text":[16,448,120,20],"right_bt_text":[184,448,120,20],"chip_relay1":[15,2,30,30],"chip_relay2":[44,2,30,30],"chip_climate":[73,2,30,30],"chip01":[102,2,30,30],"chip02":[131,2,30,30],"chip03":[160,2,30,30],"chip04":[189,2,30,30],"chip05":[218,2,30,30],"chip06":[247,2,30,30],"chip07":[276,2,30,30],"value01_icon":[161,201,25,25],"value03":[188,252,131,25],"value03_icon":[161,252,25,25],"value02_icon":[161,226,25,25],"value02":[188,226,131,25],"wifi_icon":[282,66,30,30],"indr_temp_icon":[156,157,35,40],"bt_notific":[264,280,42,42],"bt_qrcode":[164,328,42,42],"bt_entities":[214,328,42,42],"button07":[264,328,42,42],"meridiem":[274,96,40,20],"button01":[14,376,42,42],"button02":[63,376,42,42],"button03":[114,376,42,42],"button04":[164,376,42,42],"button05":[214,376,42,42],"button06":[264,376,42,42],"bt_utilities":[214,280,42,42],"value04_icon":[15,323,25,25],"value04":[42,323,120,25],"bt_icon":[282,33,30,30]},"buttonpage01":{"page_label":[10,8,244,30],"page_index":[194,43,62,20],"button_back":[260,33,60,40],"button01pic":[38,74,100,100],"button02pic":[181,74,100,100],"button03pic":[38,176,100,100],"button04pic":[181,176,100,100],"button05pic":[38,279,100,100],"button06pic":[181,279,100,100],"button07pic":[38,380,100,100],"button08pic":[181,380,100,100],"button01text":[47,126,82,40],"button02text":[190,126,82,40],"button03text":[47,227,82,40],"button04text":[190,227,82,40],"button05text":[47,329,82,40],"button06text":[190,329,82,40],"button07text":[47,430,82,40],"button08text":[190,430,82,40],"button01icon":[38,78,48,48],"button02icon":[181,78,48,48],"button03icon":[38,180,48,48],"button04icon":[181,180,48,48],"button05icon":[38,283,48,48],"button06icon":[181,283,48,48],"button07icon":[38,384,48,48],"button08icon":[181,384,48,48],"button01bri":[84,84,48,30],"button02bri":[226,84,48,30],"button03bri":[83,186,48,30],"button04bri":[226,186,48,30],"button05bri":[83,289,48,30],"button06bri":[225,289,48,30],"button07bri":[83,390,48,30],"button08bri":[226,390,48,30],"button01":[38,74,100,100],"button02":[181,74,100,100],"button03":[38,176,100,100],"button04":[181,176,100,100],"button05":[38,279,100,100],"button06":[181,279,100,100],"button07":[38,380,100,100],"button08":[181,380,100,100],"chip_relay1":[15,2,30,30],"chip_relay2":[44,2,30,30],"chip_climate":[73,2,30,30],"chip01":[102,2,30,30],"chip02":[131,2,30,30],"chip03":[160,2,30,30],"chip04":[189,2,30,30],"chip05":[218,2,30,30],"chip06":[247,2,30,30],"chip07":[276,2,30,30],"label_chips":[10,38,182,30]},"entitypage01":{"value01_label":[40,60,150,50],"value05_label":[40,260,150,50],"value04_label":[40,210,150,50],"value02_label":[40,110,150,50],"value03_label":[40,160,150,50],"page_label":[10,0,244,30],"value06_label":[40,310,150,50],"value07_label":[40,360,150,50],"value08_label":[40,410,150,50],"value01_icon":[5,60,28,50],"value02_icon":[5,110,28,50],"value03_icon":[5,160,28,50],"value04_icon":[5,210,28,50],"value05_icon":[5,260,28,50],"value06_icon":[5,310,28,50],"value07_icon":[5,360,28,50],"value08_icon":[5,410,28,50],"value01":[199,60,120,50],"value02":[199,110,120,50],"value03":[199,160,120,50],"value04":[199,210,120,50],"value05":[199,260,120,50],"value06":[199,310,120,50],"value07":[199,360,120,50],"value08":[199,410,120,50],"button_back":[260,0,60,48],"page_index":[110,460,100,20]},"climate":{"current_temp":[5,48,310,55],"decrease_temp":[0,253,43,55],"increase_temp":[273,253,47,55],"page_label":[46,8,204,30],"slider_high":[49,253,222,25],"target_icon":[10,8,35,35],"value01_icon":[35,118,30,30],"value01":[65,118,70,30],"value02_icon":[34,158,30,30],"value02":[64,158,70,30],"value03_icon":[190,118,30,30],"value03":[220,118,70,30],"value04_icon":[187,158,30,30],"value04":[217,158,70,30],"button01":[2,347,45,66],"button02":[47,347,45,66],"button03":[92,347,45,66],"button04":[137,347,45,66],"button05":[182,347,45,66],"button06":[227,347,45,66],"button07":[272,347,45,66],"button08":[78,413,48,48],"button09":[204,413,48,48],"target_high":[176,206,125,40],"button_back":[260,0,60,48],"slider_low":[49,278,222,25],"target_low":[8,307,125,40],"climateslider":[49,267,222,25],"preset_button":[141,413,48,48],"fan_button":[262,413,48,48]},"water_heater":{"current_temp":[5,48,310,55],"decrease_temp":[0,253,43,55],"increase_temp":[273,253,47,55],"page_label":[46,8,204,30],"target_icon":[10,8,35,35],"value01_icon":[35,118,30,30],"value01":[65,118,70,30],"value02_icon":[34,158,30,30],"value02":[64,158,70,30],"value03_icon":[190,118,30,30],"value03":[220,118,70,30],"value04_icon":[190,158,30,30],"value04":[220,158,70,30],"button01":[3,360,44,44],"button02":[48,360,44,44],"button03":[93,360,44,44],"button04":[138,360,44,44],"button05":[183,360,44,44],"button06":[228,360,44,44],"button07":[273,360,44,44],"button08":[137,415,45,45],"button_back":[260,0,60,48],"slider":[49,267,222,25],"target":[188,218,125,40]},"utilities":{"button_back":[260,0,60,47],"unavailable":[318,478,2,2],"title_icon":[12,8,35,35],"title":[48,8,213,30],"home_icon":[136,364,48,48],"home_label":[128,409,70,20],"home":[128,428,70,20],"homeb":[128,448,70,20],"home_line":[158,116,4,250],"grid_icon":[136,68,48,48],"grid_label":[128,48,70,20],"grid":[87,113,70,20],"gridb":[163,113,70,20],"group01_icon":[17,68,48,48],"group01_label":[6,48,70,20],"group01":[6,113,70,20],"group01b":[6,133,70,20],"group01_line":[65,92,65,4],"group02_icon":[260,68,48,48],"group02_label":[248,48,70,20],"group02":[248,113,70,20],"group02b":[248,133,70,20],"group02_line":[189,91,65,4],"group03_icon":[17,217,48,48],"group03_label":[6,197,70,20],"group03":[6,262,70,20],"group03b":[6,282,70,20],"group03_line":[66,240,92,4],"group04_icon":[260,217,48,48],"group04_label":[248,197,70,20],"group04":[248,262,70,20],"group04b":[248,282,70,20],"group04_line":[160,240,95,4],"group05_icon":[17,365,48,48],"group05_label":[6,345,70,20],"group05":[6,410,70,20],"group05b":[6,430,70,20],"group05_line":[64,389,65,4],"group06_icon":[260,365,48,48],"group06_label":[248,345,70,20],"group06":[248,410,70,20],"group06b":[248,430,70,20],"group06_line":[189,390,65,4]},"qrcode":{"button_back":[260,0,60,48],"qr":[70,150,180,180],"icon_state":[10,8,35,35],"page_label":[46,8,204,30]},"notification":{"notifi_text01":[15,60,291,300],"notifi_label":[10,7,249,42],"button_back":[260,0,60,48],"bt_accept":[15,365,90,79],"bt_clear":[209,365,90,79]},"screensaver":{"text":[0,45,320,390],"chip_relay1":[15,2,30,30],"chip_relay2":[44,2,30,30],"chip_climate":[73,2,30,30],"chip01":[102,2,30,30],"chip02":[131,2,30,30],"chip03":[160,2,30,30],"chip04":[189,2,30,30],"chip05":[218,2,30,30],"chip06":[247,2,30,30],"chip07":[276,2,30,30],"time_hour":[0,45,320,195],"time_minute":[0,240,320,195],"time_meridiem":[0,435,320,45]}}}};
/* Preview images from NSPanel Easy (MIT). Generated by scripts/extract_layout.py */
const ASSETS = {"landscape": {"bg": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAFAAeADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5UooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKlt7eW6mWGFC7seAKaV9EJtJXYxEaVwiKWY8ACtq00pLbDzfPJ6dlq9a6bFpcfJDzkfM/p7Co3fJrrhQUNZbnnVMU6mkNjmaKKK4z0gooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiip7OyuNQuY7a1iaWWQ4VVGaaV9EJtJXYWVlPqFzHbW0bSSyHAUCuyg0628P25iRllumH7yQfyHtVq0s7XwpZmCJkmv5Biacc7f9lfb371jXV2ZGJJ5r06dFUI3l8X5HiVcRLFStHSH5/8AS4nLEnNVWYUx5MmmF+fesZSuzeFOyMaiiiuE9UKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiuj8LeCb/xM5mBW1sIz+9upPur9B3NXTpyqS5YK7Mq1aFGLnUdkZGlaTea1epZ2URklbnrgKO5J7Cu0hisPC1s9tZOtxdsMTXWB+Seg9+9Talq+naHZvo/h5THbnie5J+e5Pv6D26Vy890zk5JrvhCNDzl+Xp/meVOdTF7q0O3V+v+X3k91eGViSxOapvLnvUTSZ70wtWMpts6oUktiQvTd9R5pC1ZuRqolGiiiuc6wooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiirVlpd5qL7bW3eT36Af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CiiigAooooAKKKKACiiigCa1u5rOUSQSFGH5Gt2116K6AScCOT1/hNc5RRY6sPjKlHSL07HWOobkEEHvVdo6woL2e2+5Icf3TyKvx60rcSxEe60I9GOOpVPi0ZaaOm+X6U0alav/ABlfqDTvt1oP+Wo/I1SK5qb15kAjpyx1C+qWyfd3P9BVWXWJDxFGqe55NVdIiVejDqam0IMsQo9TVK61dYwUtxlv756CsyW4lmOZJGb27VHQ6nY5auObVqasOd2kYsxJJ6k02iiszzwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/2Q==", "bg_climate": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAFAAeADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5UooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKlt7eW6mWGFC7scACmlfRCbSV2MSNpXCIpZjwAK2rTSktsPN80np2Wr1rpsWlx9Q85HzP6ewpjvk11woKOstzzqmKdTSGxzFFFFcZ6QUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRU9lZXGoXMdtaxNLLIcKqjNNK+iE2krsLKyn1C5jtraNpJZDgKBXZ2+nW3h+3MSMstyw/eSD+Q9qtWlna+FLMwRMkt/IMTTj+H/ZX29+9Yt1dmRic816dOjGhG8vi/I8SriJYqVo6Q/P/AIAlxOWJ5qqzD/JpryZJqMvz71jKV2bwp2RjUUUVwnqhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUV0fhbwTf+JmMwItbCM/vbqT7q/QdzV06cqkuWCuzKtWhRi51HZGRpOk3mtXqWdlEZJW564CjuST0FdrDFYeFrZ7aydbi7cYmusD8k9B796m1LVtO0OzfR/DyGO3PE9yT89yfc9h7dK5aa6ZycnNd8IRoecvy9P8zypzqYvdWh26v1/wAvvLF1emRiS2c1SeXPeo2kz3qMtWM6jZ1QpJbEhek31Hmk3Vnc1UShRRRXOdYUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRVuy0u81F9trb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KACiiigAooooAKKKKACiiigCY28q/eicD3BphUjivQ11NT12ke/NKf7Nu+Li0gfPfbg1zLEPqj6L+w4S+Cr96POQCaK76fwXpeoAtZXBtpeoRzlT/UVy+s+GtR0R/wDSoD5Z+7IvKN+NawqxlscGMyjE4Zc8lePdar/gfMyKKUjHSkrQ8wKKXFJQAUUUUAFFLgmnCMmgdhlOCk1IsVPCU7FqDZGqYqRUp4SpFSmkbRpkapU8ceT0pyRVct7csQAK0jE6adFthaWhkYACtW/1CLw3aBY8Nfyr8oz/AKoep96jnvYdCthKwV7lh+7Q9vc+1clc3Mt3O887l5HOSxrWU1TVludVevHCR5YfG/w/4IySR5XaSRizsckk5JNNoorkPCCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDWttRIgQM3IGKmGq7f4qxKKj2aOyONqRWh0sGvmIjEmPxrcsfGypGYbhY54W4aOQblP4V57RS9ktzro5ziKWx291ofhzXZN2m30emXDn/AFE5zESfRu341nX/AMP/ABBY5zYNMnUPCwdSPwrmsn1rotA8a3+jgQSu1xa/3GPK/Q1eyIpVMHXqfv04X6x2+7/Izn0DU4iQ9lOv1WojpF2v3oyv1rvv7Vg1SDz7eTeD1GeR9ayrpcnkUlK56NXJqEVzQm5L5HK/2dIPvECgWe3rWzLH1qs8dUjz5YOMdih5IHajy6tmOm7Koz9lYrhPanBKn2UoTPaqSKVMiWOpVjqRY6miizVJG0KVxIYckVbnuodKg8xwGkP3E9fr7VXur2LTk5AaUj5V/qawLi4kuZTJKxZj+lU5qO25VbExw65YfF+Qt1dS3k7TTOWdv0qGiiuc8WUnJ3e4UUUUCCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigCa1u5rOUSQSFG/Q1vWuvRXQCTgRyevY1zdFFjqw+MqUdIvTsdY6hhkEEHvUDR1hQX09t9yQ4/unkVej1tSMSxEe60I9GOOpVPi0ZaaOm+XmkXUrV/4yv1FL9vtB/y1H5GqRXNTevMhRHThHUD6pap93cx9hVaXWJDxFGqe55NVdIiVelDqae0KMsQo9TxVO61dYwUtgC3989Ky5biWc5kkZv5VHQ6nY5auOb0pqw53aRizElj1JptFFZnnhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAH//Z"}, "portrait": {"bg": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAHgAUADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5UooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKsWNlJf3SW8Q5Y8n0Hc1XrstH01dH0oXMy4uroZAI5SPt+fX8q3oUvaS8luc2KxHsYabvY42iiisDpCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKsWFhcanew2dpGZJ5mCIo7k00r6ITaSuzT8K6OupXxnuVP2K1/eTHHDeifif0zWxrGpNdzu59eAOg9qn1BrbRbNNJsnDrFzNKB/rpO5+nYe1c9NMWOc16GlKHJ16nka16ntXt09P+CY1FFFecewFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRT4oZJ5ViiRpJHOFVRkk+woASON5XWONS7scBVGSTXodtp8fgPRGabB1y/Taf+nWI9VH+0e/5VL4a0C28KQHUdRCPqO3KqQCtuP6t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/tv2itVj93+RuyRCoTF7VSXXpf44kb6cU462hH+oP/fVWmZvE0JdS0I6cI8VnPrDH7kSj6mqs17PPw8hx6DgU7mUsXSj8OppXGpRW4Kx4kf9BWVNPJcPvkbJ/lUdFJybOCtiJ1N9gooopGAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAH//2Q==", "bg_climate": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAHgAUADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5UooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKsWNlJf3SW8Q5Y8n0Hc1XrstH01dH0oXMy4uroZAI5SPt+fX8q3oUvaS8luc2KxHsYabvY42iiisDpCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKsWFhcanew2dpGZJ5mCIo7k00r6ITaSuzT8K6OupXxnuVP2K1/eTHHDeifif0zWxrGpNdzu59eAOg9qn1BrbRbNNJsnDrFzNKB/rpO5+nYe1c9NMWOc16GlKHJ16nka16ntXt09P+CY1FFFecewFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRT4oZJ5ViiRpJHOFVRkk+woASON5XWONS7scBVGSTXodtp8fgPRGabB1y/Taf+nWI9VH+0e/5VL4a0C28KQHUdRCPqO3KqQCtuP6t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2+h5FLlPQ/tv2itVj93+RuyRCoTF7VSXXpf44kb6cU462hH+oP8A31VpmbxNCXUtCOnCPFZz6wx+5Eo+pqrNezz8PIceg4FO5lLF0o/DqaVxqUVuCseJH/QVlTTyXD75Gyf5VHRScmzgrYidTfYKKKKRgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB/9k="}};
const SUN = "data:image/png;base64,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";

/* NSPanel Easy Editor – Home Assistant sidebar panel.
 * Graphical editor for automations based on the NSPanel Easy blueprint
 * (https://github.com/edwardtfn/NSPanel-Easy). Layout positions of the
 * display pages were taken from NSPanel Easy's HMI sources (MIT).
 * Needs: ASSETS, SUN, LAYOUTS, I18N and YAML defined before this part (see scripts/build.mjs). */

const EDITOR_VERSION = '0.1.0';
const BP_SUFFIX = 'nspanel_easy_blueprint.yaml';
const BP_IMPORT = 'https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fedwardtfn%2FNSPanel-Easy%2Frefs%2Ftags%2Flatest%2Fnspanel_easy_blueprint.yaml';

const CSS = `
:host{display:block;min-height:100vh;background:var(--primary-background-color);color:var(--primary-text-color);font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif);--acc:#ff4f00;--line:var(--divider-color,#3334);--card:var(--card-background-color,#fff);--mute:var(--secondary-text-color,#666)}
*{box-sizing:border-box;min-width:0}
[hidden]{display:none!important}
button,input,select,textarea{font:inherit;color:inherit}
:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
.bar{position:sticky;top:0;z-index:4;display:flex;align-items:center;gap:8px;min-height:56px;padding:4px 12px 4px 4px;background:var(--app-header-background-color,var(--primary-color));color:var(--app-header-text-color,#fff);flex-wrap:wrap}
.bar h1{font-size:20px;font-weight:400;margin:0 8px 0 0;white-space:nowrap}
.bar select{min-height:40px;max-width:min(320px,60vw);border-radius:8px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.12);padding:0 10px;color:inherit}
.bar select option{color:#000}
.bar select.lang{max-width:130px}
.bar .sp{flex:1}
.bar .st{font-size:13px;opacity:.9;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.18)}
.bar .st.dirty{background:#ff9800;color:#000}
.hb{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid rgba(255,255,255,.5);background:transparent;color:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.hb.pri{background:#fff;color:var(--primary-color);border-color:#fff;font-weight:500}
.hb:disabled{opacity:.45;cursor:default}
.wrap{max-width:1300px;margin:0 auto;padding:20px max(2vw,12px) 60px}
.main{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:28px;align-items:start}
@media(max-width:900px){.main{grid-template-columns:minmax(0,1fr)}}
.seg,.sub2{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;align-items:center}
.sub2{min-height:38px;font-size:14px;color:var(--mute);margin-bottom:14px}
.tab{min-height:38px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:transparent;cursor:pointer;font-size:14px}
.tab[aria-pressed=true]{background:var(--primary-color);color:var(--text-primary-color,#fff);border-color:var(--primary-color)}
.sub2 .tab{min-height:34px}
.sub2 .opts{display:inline-flex;align-items:center;gap:12px;margin-left:auto;flex-wrap:wrap}
.sub2 label{display:inline-flex;align-items:center;gap:6px;cursor:pointer}
.in.mini{min-height:34px;padding:4px 8px;font-size:13px;width:auto}
.panel.m-us{max-width:400px}
.m-usl .pbody,.m-usll .pbody{display:flex;gap:14px;align-items:stretch}
.m-usll .pbody{flex-direction:row-reverse}
.m-usl .glass,.m-usll .glass{flex:1}
.m-usl .hw,.m-usll .hw{grid-template-columns:1fr;grid-template-rows:1fr 1fr;margin-top:0;width:72px;gap:12px}
.m-usl .hw .key[data-el="hw:right"]{order:-1}
.m-usl .key,.m-usll .key{font-size:12px;padding:4px;word-break:break-word}
.m-usl .panel,.m-usll .panel{max-width:760px}
.panel.m-usl,.panel.m-usll{max-width:760px}
.panel{background:var(--card);border-radius:24px;padding:clamp(10px,2vw,24px);box-shadow:var(--ha-card-box-shadow,0 2px 8px rgba(0,0,0,.2));max-width:680px;margin:0 auto;border:1px solid var(--line)}
.glass{aspect-ratio:3/2;border-radius:6px;overflow:hidden;position:relative;background:#000}
.hw{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
.key{min-height:56px;border-radius:10px;border:1px solid var(--line);background:var(--primary-background-color);cursor:pointer;font-size:14px;color:var(--mute)}
.key.sel{outline:2px solid var(--acc);outline-offset:2px}
.note{font-size:13px;color:var(--mute);margin:10px auto 0;max-width:680px}
.scr{position:absolute;left:0;top:0;width:480px;height:320px;transform-origin:0 0;background-size:cover;color:#fff;font-family:Roboto,'Noto Sans',sans-serif}
.c{position:absolute;display:flex;align-items:center;overflow:hidden;white-space:nowrap;line-height:1}
.h{cursor:pointer;border-radius:4px}
.h:hover{box-shadow:0 0 0 1px rgba(255,255,255,.35)}
.h.sel{box-shadow:0 0 0 2px var(--acc)!important}
.ph{color:rgba(255,255,255,.25)}
.dash{box-shadow:0 0 0 1px rgba(255,255,255,.14) inset}
ha-icon{display:inline-flex}
.bt{position:absolute;border-radius:14px;background:#444}
.bt.on{background:#fff}
.bt .i{position:absolute;display:grid;place-items:center}
.bt .v{position:absolute;font-size:17px;color:#fff;overflow:hidden;white-space:nowrap;display:flex;align-items:center;justify-content:flex-end;padding-right:4px}
.bt.on .v,.bt.on .t{color:#292d29}
.bt .t{position:absolute;font-size:15px;line-height:1.15;color:#fff;white-space:normal;overflow:hidden;display:flex;align-items:center}
.bt.free{background:transparent;box-shadow:0 0 0 1px rgba(255,255,255,.18) inset}
.idx{position:absolute;left:190px;top:300px;width:100px;text-align:center;font-size:14px;color:#848284}
.back{position:absolute;left:385px;top:0;width:95px;height:45px;display:grid;place-items:center;color:#848284}
.secs{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}
.secs button{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:46px;padding:8px 14px;border-radius:10px;border:1px solid var(--line);background:var(--card);cursor:pointer;text-align:left;font-size:15px}
.secs button[aria-pressed=true]{border-color:var(--primary-color);box-shadow:0 0 0 1px var(--primary-color) inset}
.secs b{font-weight:500;font-size:12px;min-width:24px;height:22px;padding:0 7px;border-radius:999px;background:var(--primary-color);color:var(--text-primary-color,#fff);display:inline-grid;place-items:center}
.secs b.z{background:transparent;color:var(--mute);border:1px solid var(--line)}
.insp{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px;position:sticky;top:72px;max-height:calc(100vh - 90px);overflow:auto}
@media(max-width:900px){.insp{position:static;max-height:none}}
.insp h2{font-size:20px;margin:0 0 4px;font-weight:500}
.insp .s{color:var(--mute);font-size:14px;margin:0 0 16px}
.fld{display:block;margin-bottom:14px}
.fld>span{display:block;font-size:14px;font-weight:500;margin-bottom:4px}
.fld small{display:block;color:var(--mute);font-size:13px;margin-top:3px}
.fld small.err{color:var(--error-color,#db4437)}
code{font:12px ui-monospace,Menlo,Consolas,monospace;color:var(--mute)}
.in{width:100%;min-height:42px;padding:8px 12px;border-radius:8px;border:1px solid var(--line);background:var(--primary-background-color);font-size:15px}
.in.bad{border-color:var(--error-color,#db4437)}
.mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px}
textarea.in{min-height:96px;resize:vertical;line-height:1.45}
.row{display:flex;gap:10px;align-items:center}
.row .in{flex:1}
.ico{flex:none;width:42px;height:42px;border-radius:8px;border:1px solid var(--line);display:grid;place-items:center;background:#000;color:#cecfce}
.col{flex:none;width:54px;height:42px;border-radius:8px;border:1px solid var(--line);padding:3px;background:var(--primary-background-color);cursor:pointer}
.chk{display:flex;gap:10px;align-items:center;min-height:40px;cursor:pointer;margin-bottom:8px}
.chk input{width:20px;height:20px;accent-color:var(--primary-color);flex:none}
.chk span{font-size:15px}
.clr{background:none;border:0;color:var(--mute);cursor:pointer;font-size:14px;text-decoration:underline;padding:6px 0}
.sw{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.sw button{width:28px;height:28px;border-radius:7px;border:1px solid var(--line);cursor:pointer}
.mlt{border:1px solid var(--line);border-radius:8px;padding:4px 12px;background:var(--primary-background-color)}
.mlt .chk{margin:0}
.ep{position:relative}
.el{position:absolute;left:0;right:0;top:100%;z-index:5;margin-top:4px;max-height:340px;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.25);padding:4px 0}
.eo{display:flex;gap:12px;align-items:center;padding:8px 12px;cursor:pointer;min-height:56px}
.eo:hover,.eo.act{background:rgba(127,127,127,.14)}
.eo.cur{cursor:default;padding:8px 10px;margin-top:6px;border:1px solid var(--line);border-radius:8px;min-height:0}
.eo.cur:hover{background:none}
.eo-i{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(127,127,127,.15);color:var(--state-icon-color,var(--mute))}
.eo-t{flex:1;display:flex;flex-direction:column;gap:1px;overflow:hidden}
.eo-t b{font-weight:500;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.eo-t small,.eo-t code{font-size:12px;color:var(--mute);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:0}
.eo-v{flex:none;max-width:40%;font-size:14px;color:var(--mute);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hs ha-selector{display:block}
.el .em{padding:10px 14px;font-size:13px;color:var(--mute)}
.dur{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.dur label{font-size:13px;color:var(--mute)}
.hint{font-size:14px;color:var(--mute);border-left:3px solid var(--line);padding-left:10px;margin:0 0 14px}
.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid var(--line);background:var(--card);cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:14px}
.btn.pri{background:var(--primary-color);color:var(--text-primary-color,#fff);border-color:var(--primary-color)}
details.more{margin-top:28px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 18px}
details.more summary{cursor:pointer;font-weight:500;min-height:32px;display:flex;align-items:center}
pre.out{margin:12px 0 0;background:#0d0e10;color:#d8dbe0;border-radius:12px;padding:16px 18px;font:13px/1.55 ui-monospace,Menlo,Consolas,monospace;max-height:420px;overflow:auto}
.acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.bk{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line);font-size:14px}
.empty{max-width:560px;margin:60px auto;text-align:center;line-height:1.5}
.empty h2{font-weight:400}
dialog{border:1px solid var(--line);border-radius:16px;background:var(--card);color:var(--primary-text-color);width:min(680px,92vw);padding:20px}
dialog::backdrop{background:rgba(0,0,0,.5)}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#323232;color:#fff;padding:12px 18px;border-radius:8px;font-size:14px;opacity:0;pointer-events:none;transition:opacity .2s;z-index:9;max-width:90vw}
.toast.v{opacity:1}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
`;

const HTML = `
<div class="bar">
  <span id="menu"></span>
  <h1 data-i18n="app.title"></h1>
  <select id="auto" data-i18n-aria="bar.automation"></select>
  <span class="st" id="st">–</span>
  <span class="sp"></span>
  <select id="lang" class="lang" data-i18n-aria="bar.language"></select>
  <button class="hb" id="bDiscard" disabled><ha-icon icon="mdi:undo"></ha-icon><span data-i18n="bar.discard"></span></button>
  <button class="hb pri" id="bSave" disabled><ha-icon icon="mdi:content-save"></ha-icon><span data-i18n="bar.save"></span></button>
</div>
<div class="wrap" id="wrap">
  <div class="empty" id="msg"></div>
  <div id="app" hidden>
    <div class="main">
      <section>
        <div class="seg" id="seg"></div>
        <div class="sub2" id="sub2"></div>
        <div class="secs" id="secs" hidden></div>
        <div class="panel m-eu" id="pv">
          <div class="pbody">
            <div class="glass" id="glass"><div class="scr" id="scr"></div></div>
            <div class="hw">
              <button class="key" data-el="hw:left"></button>
              <button class="key" data-el="hw:right"></button>
            </div>
          </div>
        </div>
        <p class="note" id="note" data-i18n="note.preview"></p>
      </section>
      <aside class="insp" id="insp" aria-live="polite"></aside>
    </div>
    <details class="more" id="yamlBox">
      <summary data-i18n="yaml.summary"></summary>
      <pre class="out" id="out"></pre>
      <div class="acts">
        <button class="btn" id="bCopy"><ha-icon icon="mdi:content-copy"></ha-icon><span data-i18n="yaml.copy"></span></button>
        <button class="btn" id="bImport"><ha-icon icon="mdi:import"></ha-icon><span data-i18n="yaml.paste"></span></button>
      </div>
      <h3 style="font-size:15px;font-weight:500;margin:22px 0 4px" data-i18n="yaml.backups"></h3>
      <p style="font-size:13px;color:var(--mute);margin:0 0 8px" data-i18n="yaml.backups_hint"></p>
      <div id="bks"></div>
    </details>
  </div>
</div>
<dialog id="dlg">
  <h2 style="margin:0 0 6px;font-weight:500" data-i18n="dlg.title"></h2>
  <p style="color:var(--mute);font-size:14px;margin:0 0 12px" data-i18n="dlg.text"></p>
  <textarea id="dIn" class="in mono" style="min-height:260px" spellcheck="false"></textarea>
  <small id="dErr" style="color:var(--error-color,#db4437)"></small>
  <div class="acts" style="justify-content:flex-end">
    <button class="btn" id="dCancel" data-i18n="dlg.cancel"></button>
    <button class="btn pri" id="dOk" data-i18n="dlg.ok"></button>
  </div>
</dialog>
<div class="toast" id="toast"></div>
`;

/* ---------- static data ---------- */
const DOM = {light:'lightbulb',switch:'toggle-switch-variant',cover:'window-shutter',climate:'thermostat',scene:'palette',script:'script-text',fan:'fan',media_player:'speaker',binary_sensor:'checkbox-blank-circle-outline',sensor:'eye',lock:'lock',input_boolean:'toggle-switch-variant',automation:'robot',button:'gesture-tap-button',input_button:'gesture-tap-button',alarm_control_panel:'shield-home',vacuum:'robot-vacuum',calendar:'calendar',water_heater:'water-boiler',humidifier:'air-humidifier',lawn_mower:'robot-mower',timer:'timer-outline',select:'format-list-bulleted',input_select:'format-list-bulleted',remote:'remote',weather:'weather-partly-cloudy',group:'google-circles-communities',person:'account',zone:'map-marker-radius'};
const SW = [[0,128,248],[200,204,200],[255,255,255],[255,193,7],[255,152,0],[255,87,34],[248,0,0],[76,175,80],[0,188,212],[180,120,255]];
const FONT = {0:16,1:18,2:22,3:26,4:36,5:48,6:72,7:24,8:32,10:48,11:112,12:188};
const ON_STATES = ['on','open','opening','closing','playing','home','unlocked','active','cleaning','heat','cool','heat_cool','auto','dry','fan_only','armed_home','armed_away','armed_night'];
/* ---------- i18n ----------
 * Language packs live in frontend/src/i18n/<code>.json and are bundled into I18N.
 * English is the fallback for every missing key. */
let LANG = 'en';
const pack = () => I18N[LANG] || I18N.en;
const P = k => pack()[k] ?? I18N.en[k];
function t(key, ...a) {
  const v = pack()[key] ?? I18N.en[key] ?? key;
  return String(v).replace(/\{(\d)\}/g, (m, i) => a[i] ?? '');
}
function pickLang(hass) {
  let want = '';
  try { want = localStorage.getItem('nspee-lang') || ''; } catch (e) {}
  want = want || (hass && (hass.locale?.language || hass.language)) || navigator.language || 'en';
  if (I18N[want]) return want;
  const base = want.split(/[-_]/)[0];
  return I18N[base] ? base : 'en';
}
const RULES = () => (P('blueprint_rules') || []).map(([r, f, b]) => [new RegExp(r, f), b]);
const tr = s => { let out = String(s || '').replace(/\*\*|`|"/g, ''); for (const [r, b] of RULES()) out = out.replace(r, b); return out.trim(); };

/* ---------- helpers ---------- */
const pad = n => String(n).padStart(2,'0');
const N = pad;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const isRGB = v => Array.isArray(v) && v.length === 3 && v.every(x => typeof x === 'number');
const rgb = a => isRGB(a) ? `rgb(${a.join(',')})` : '';
const hex = a => isRGB(a) ? '#' + a.map(v => (+v).toString(16).padStart(2,'0')).join('') : '#c8ccc8';
const fromHex = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const isEmpty = v => v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && v && !Object.keys(v).length);
function strf(f, d = new Date()) {
  return String(f || '').replace(/%(-?)([AaBbdmYyHIMp])/g, (m, nz, c) => {
    const z = v => nz ? String(v) : pad(v), h = d.getHours();
    switch (c) {
      case 'A': return P('days')[d.getDay()]; case 'a': return P('days_short')[d.getDay()];
      case 'B': return P('months')[d.getMonth()]; case 'b': return P('months_short')[d.getMonth()];
      case 'd': return z(d.getDate()); case 'm': return z(d.getMonth()+1);
      case 'Y': return d.getFullYear(); case 'y': return pad(d.getFullYear() % 100);
      case 'H': return z(h); case 'I': return z(h % 12 || 12); case 'M': return pad(d.getMinutes());
      case 'p': return h < 12 ? 'AM' : 'PM';
    }
  });
}

/* ---------- the panel element ---------- */
class NSPanelEasyEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({mode:'open'}); }
  set hass(h) { this._hass = h; if (this._app) this._app.onHass(); else this._maybeBoot(); }
  get hass() { return this._hass; }
  set narrow(n) { this._narrow = n; if (this._menu) this._menu.narrow = n; }
  set panel(p) { this._panel = p; }
  set route(r) { this._route = r; }
  connectedCallback() { this._maybeBoot(); }
  _maybeBoot() {
    if (this._booted || !this._hass || !this.isConnected) return;
    this._booted = true;
    this.shadowRoot.innerHTML = `<style>${CSS}</style>${HTML}`;
    const m = document.createElement('ha-menu-button');
    m.hass = this._hass; m.narrow = this._narrow;
    this.shadowRoot.getElementById('menu').append(m);
    this._menu = m;
    LANG = pickLang(this._hass);
    this._app = createApp(this.shadowRoot, () => this._hass);
  }
}
if (!customElements.get('nspanel-easy-editor')) customElements.define('nspanel-easy-editor', NSPanelEasyEditor);

/* ---------- app ---------- */
function createApp(root, H) {
  const $ = id => root.getElementById(id);
  let SCH = [], KT = {}, KSEC = {}, DEF = {}, RANK = {}, BP_PATH = '', BP_NAME = '';
  let DEVICES = [], AUTOS = [], MD = null;
  let curId = null, orig = null, S = null, dirty = false, isNew = false;
  let HASEL = !!customElements.get('ha-selector');
  let cur = {view:'home', page:1, el:'clock:', sub:'cl', sec:'localization'}, live = true;

  /* ----- schema from the installed blueprint ----- */
  function buildSchema(md) {
    SCH = []; KT = {}; KSEC = {}; DEF = {}; RANK = {};
    let i = 0;
    const addKey = (sec, k, v) => {
      const sel = v.selector || {}, t = Object.keys(sel)[0] || 'text', o = sel[t] || {};
      const x = {t, l: tr(v.name) || k, d: tr(v.description || '').split('\n')[0].slice(0, 200), m: !!o.multiple, mn: o.min, mx: o.max, filter: o.filter, sel, o: null};
      if (t === 'select') x.o = (o.options || []).map(p => typeof p === 'string' ? [p,p] : [String(p.value), tr(p.label)]);
      KT[k] = x; KSEC[k] = sec.id; RANK[k] = i++;
      if (v.default !== undefined && v.default !== null && !(Array.isArray(v.default) && !v.default.length && t !== 'select') && v.default !== '') DEF[k] = v.default;
      sec.k.push([k, t, x.l]);
    };
    const SECN2 = P('sections') || {};
    const dev = {id:'device', n: SECN2.device || t('sec.device'), k:[]};
    SCH.push(dev);
    for (const [k, v] of Object.entries(md.input || {})) {
      if (v && v.input) {
        const sec = {id:k, n: SECN2[k] || tr(v.name) || k, k:[]};
        for (const [k2, v2] of Object.entries(v.input)) addKey(sec, k2, v2 || {});
        SCH.push(sec);
      } else addKey(dev, k, v || {});
    }
  }

  /* ----- loading ----- */
  async function loadAll(selectId) {
    const hass = H();
    try {
      const bps = await hass.callWS({type:'blueprint/list', domain:'automation'});
      BP_PATH = Object.keys(bps).find(p => p.endsWith(BP_SUFFIX)) || '';
      if (!BP_PATH || bps[BP_PATH].error) return showMsg(`<h2>${esc(t('msg.bp_missing_title'))}</h2><p>${esc(t('msg.bp_missing_text'))}</p><p><a href="${BP_IMPORT}" target="_blank" rel="noreferrer">${esc(t('msg.bp_import'))}</a> ${esc(t('msg.bp_reload'))}</p>`);
      const md = bps[BP_PATH].metadata; MD = md;
      BP_NAME = md.name || 'NSPanel Easy';
      buildSchema(md);
    } catch (e) { return showMsg(`<h2>${esc(t('msg.load_error'))}</h2><p>${esc(e.message || e)}</p>`); }
    try {
      const [entries, devs] = await Promise.all([
        hass.callWS({type:'config_entries/get', domain:'esphome'}).catch(() => []),
        hass.callWS({type:'config/device_registry/list'}),
      ]);
      const ids = new Set(entries.map(e => e.entry_id));
      DEVICES = devs.filter(d => d.config_entries.some(c => ids.has(c)))
        .map(d => ({id:d.id, name:d.name_by_user || d.name || d.id, model:d.model || ''}))
        .sort((a,b) => (/nspanel/i.test(b.name + b.model) - /nspanel/i.test(a.name + a.model)) || a.name.localeCompare(b.name));
    } catch (e) { DEVICES = []; }
    await loadAutos();
    $('msg').hidden = true; $('app').hidden = false;
    const pick = selectId ?? (AUTOS[0] && AUTOS[0].id);
    if (pick) await openAuto(pick); else startNew();
  }
  async function loadAutos() {
    const hass = H();
    const list = Object.values(hass.states).filter(s => s.entity_id.startsWith('automation.') && s.attributes.id);
    const cfgs = await Promise.all(list.map(s => hass.callApi('GET', 'config/automation/config/' + encodeURIComponent(s.attributes.id)).then(c => [s, c]).catch(() => null)));
    AUTOS = cfgs.filter(x => x && x[1] && x[1].use_blueprint && String(x[1].use_blueprint.path).endsWith(BP_SUFFIX))
      .map(([s, c]) => ({id: String(c.id ?? s.attributes.id), alias: c.alias || s.attributes.friendly_name, entity: s.entity_id}))
      .sort((a,b) => a.alias.localeCompare(b.alias));
    fillAutoSelect();
  }
  function fillAutoSelect() {
    $('auto').innerHTML = AUTOS.map(a => `<option value="${esc(a.id)}" ${a.id === curId && !isNew ? 'selected' : ''}>${esc(a.alias)}</option>`).join('')
      + (isNew ? `<option value="__new" selected>${esc(S.alias)} ${esc(t('auto.new_suffix'))}</option>` : '')
      + `<option value="__add">${esc(t('auto.new_option'))}</option>`;
  }
  async function openAuto(id) {
    try {
      const c = await H().callApi('GET', 'config/automation/config/' + encodeURIComponent(id));
      curId = id; isNew = false; orig = clone(c);
      S = {alias: c.alias || '', description: c.description || '', inputs: clone(c.use_blueprint.input || {})};
      setDirty(false); fillAutoSelect(); all();
    } catch (e) { toast(t('toast.load_failed', e.message || e.body?.message || e)); }
  }
  function startNew() {
    curId = String(Date.now()); isNew = true; orig = null;
    const dev = DEVICES.find(d => /nspanel/i.test(d.name + d.model));
    S = {alias: t('auto.default_alias', dev ? dev.name : 'Easy'), description: '', inputs: dev ? {nspanel_name: dev.id} : {}};
    cur.el = 'gen'; setDirty(true); fillAutoSelect(); $('msg').hidden = true; $('app').hidden = false; all();
  }
  function showMsg(h) { $('msg').innerHTML = h; $('msg').hidden = false; $('app').hidden = true; }

  /* ----- saving ----- */
  function buildConfig() {
    const base = orig ? clone(orig) : {id: curId, mode: 'restart'};
    base.alias = S.alias || 'NSPanel'; base.description = S.description || '';
    base.use_blueprint = {path: BP_PATH, input: clone(S.inputs)};
    delete base.triggers; delete base.trigger; delete base.actions; delete base.action; delete base.conditions; delete base.condition;
    return base;
  }
  async function save() {
    if (!dirty) return;
    if (!S.inputs.nspanel_name) { toast(t('toast.need_device')); cur.el = 'gen'; all(); return; }
    const cfg = buildConfig();
    $('bSave').disabled = true;
    try {
      if (orig) backup(orig);
      await H().callApi('POST', 'config/automation/config/' + encodeURIComponent(curId), cfg);
      orig = clone(cfg); isNew = false; setDirty(false);
      toast(t('toast.saved'));
      setTimeout(() => loadAutos().then(fillAutoSelect), 1500);
    } catch (e) {
      $('bSave').disabled = false;
      toast(t('toast.save_failed', e.body?.message || e.message || e));
    }
  }
  const bkKey = () => 'nspee-bk-' + curId;
  function backup(cfg) {
    try { const L = JSON.parse(localStorage.getItem(bkKey()) || '[]'); L.unshift({t: Date.now(), cfg}); localStorage.setItem(bkKey(), JSON.stringify(L.slice(0,10))); } catch (e) {}
  }
  function backups() { try { return JSON.parse(localStorage.getItem(bkKey()) || '[]'); } catch (e) { return []; } }
  function setDirty(d) {
    dirty = d;
    $('st').textContent = d ? (isNew ? t('status.new') : t('status.unsaved')) : t('status.saved');
    $('st').classList.toggle('dirty', d);
    $('bSave').disabled = !d; $('bDiscard').disabled = !d;
  }

  /* ----- value access ----- */
  const raw = k => S.inputs[k];
  const g = k => { const v = S.inputs[k]; return isEmpty(v) ? DEF[k] : v; };
  const st = e => e && H().states[e];
  const short = e => { const s = st(e); return s ? (s.attributes.friendly_name || e) : String(e || '').split('.').pop().replace(/_/g,' '); };
  const icon = (ic, e, fb) => { if (ic && typeof ic === 'string') return ic.replace(/^mdi:/,''); const s = st(e); if (s && s.attributes.icon) return String(s.attributes.icon).replace(/^mdi:/,''); return DOM[String(e || '').split('.')[0]] || fb || 'alert-circle'; };
  const I = (n, sz, col) => `<ha-icon icon="mdi:${esc(n)}" style="--mdc-icon-size:${sz || 24}px;${col ? 'color:' + col : ''}"></ha-icon>`;
  const num = v => { const n = parseFloat(v); if (!isFinite(n)) return String(v); return (Math.round(n * 10) / 10).toString().replace('.', g('decimal_separator') || '.'); };
  function val(e, fb = '–') {
    const s = st(e); if (!s) return fb;
    if (['unavailable','unknown'].includes(s.state)) return '–';
    const u = s.attributes.unit_of_measurement;
    if (isFinite(parseFloat(s.state)) && /^-?[\d.]+$/.test(s.state)) return num(s.state) + (u ? ' ' + u : '');
    return (P('states') || {})[s.state] || s.state;
  }
  const isOn = e => { if (!live) return true; const s = st(e); if (!s) return false; return ON_STATES.includes(s.state) || (e.startsWith('climate.') && s.state !== 'off'); };
  function bri(e) {
    const s = st(e); if (!s || !isOn(e)) return '';
    const a = s.attributes, d = e.split('.')[0];
    if (d === 'light' && a.brightness != null) return Math.round(a.brightness / 2.55) + '%';
    if (d === 'cover' && a.current_position != null) return a.current_position + '%';
    if (d === 'climate' && a.current_temperature != null) return num(a.current_temperature) + '°';
    if (d === 'fan' && a.percentage != null) return a.percentage + '%';
    return '';
  }

  /* ----- field definitions for preview elements ----- */
  function def(id) {
    const [ty, a, b] = id.split(':');
    const C = k => t('common.' + k);
    const hw = s => { const p = s + '_button_', n = s === 'left' ? 1 : 2; return {t: t('hw.title_' + s), s: t('hw.sub', n), f:[[p+'entity',C('entity')],[p+'label_type',t('hw.label_type')],[p+'name',t('hw.label')],[p+'icon',t('hw.label_icon')],[p+'color',C('text_color')],[p+'state_entity',t('common.state_entity')],[p+'click_custom_action',t('hw.click')],[p+'double_click_custom_action',t('hw.double')],[p+'hold_select',t('hw.hold')],[p+'hold_custom_action',t('hw.hold_action')],['relay_' + n + '_local_fallback',t('common.fallback')],['hw_buttons_bar_color_on',t('hw.bar_on')],['hw_buttons_bar_color_off',t('hw.bar_off')]]}; };
    const P1 = 'utilities_page01_';
    switch (ty) {
      case 'clock': return {t:t('clock.title'), s:t('clock.sub'), f:[['time_format',t('common.time_format')],['date_format',t('common.date_format')],['time_label_color',t('clock.time_color')],['date_label_color',t('clock.date_color')]]};
      case 'weather': return {t:t('weather.title'), s:t('weather.sub'), f:[['weather_entity',t('weather.entity')],['weather_forecast_max_first',t('weather.max_first')]]};
      case 'outdoor': return {t:t('outdoor.title'), s:t('outdoor.sub'), f:[['outdoortemp',t('outdoor.sensor')],['home_outdoor_temp_visible',C('show')],['home_outdoor_temp_font',C('font_size')],['home_outdoor_temp_label_color',C('text_color')]]};
      case 'indoor': return {t:t('indoor.title'), s:t('indoor.sub'), f:[['indoortemp',t('indoor.sensor')],['home_indoor_temp_visible',C('show')],['home_indoor_temp_icon',C('icon')],['home_indoor_temp_icon_color',C('icon_color')],['home_indoor_temp_label_color',C('text_color')],['temp_calibration_reference',t('common.calib_ref')]]};
      case 'relay': return {t:t('relay.title', a), s:t('relay.sub', a), f:[['relay0'+a+'_icon',C('icon')],['relay0'+a+'_icon_color',C('color')],['relay_'+a+'_local_fallback',t('common.fallback')],['relay_'+a+'_entity',t('relay.override')]]};
      case 'climchip': case 'clhead': return {t: ty === 'clhead' ? t('climate.title_page') : t('climate.title_chip'), s:t('climate.sub'), f:[['climate',t('climate.entity'),t('climate.entity_hint')],['climate_chip_visibility',t('climate.chip_vis')],['thermostat_embedded_entity',t('climate.embedded'),t('climate.embedded_hint')],['thermostat_use_temp_reference',t('climate.use_ref')],['temp_calibration_reference',t('common.calib_ref')],['climate_page_button_font_size',t('climate.btn_size')]]};
      case 'chip': { const k = 'chip' + N(a); return {t:t('chip.title', a), s:t('chip.sub'), f:[[k,C('entity')],[k+'_icon',C('icon')],[k+'_icon_color',C('color')],[k+'_inverted',t('chip.inverted')],['chip_font_size',t('chip.size')],['chip_calendar_lead',t('chip.lead')]]}; }
      case 'val': { const k = 'home_value' + N(a); return {t:t('val.title', a), s: a == 4 ? t('val.sub_top') : t('val.sub_left'), f:[[k,C('entity')],[k+'_icon',C('icon')],[k+'_icon_color',C('icon_color')],[k+'_label_color',C('text_color')],[k+'_graph',t('val.graph')],[k+'_graph_min',t('val.graph_min')],[k+'_graph_max',t('val.graph_max')]]}; }
      case 'cb': { const k = a == 7 ? 'alarm' : 'home_custom_button' + N(a), p = 'home_custom_button' + N(a); return {t:t('cb.title', a), s: a == 7 ? t('cb.sub7') : t('cb.sub'), f:[[k,C('entity')],[p+'_name',C('title')],[p+'_icon',C('icon')],[p+'_confirm',C('confirm')],['custom_buttons_font_size',t('cb.size')]]}; }
      case 'qr': return {t:t('qr.title'), s:t('qr.sub'), f:[['qrcode_label',C('heading')],['qrcode_entity',t('qr.entity')],['qrcode_value',t('qr.value'),t('qr.value_hint')],['home_button05_icon',t('qr.icon')],['home_button05_icon_color',t('qr.color')]]};
      case 'ents': return {t:t('ents.title'), s:t('ents.sub'), f:[['home_button06_icon',C('icon')],['home_button06_icon_color',C('color')],['entitypages_value_alignment',t('common.align')],['entitypages_show_entities_icons',t('ents.show_icons')]]};
      case 'util': return {t:t('util.title'), s:t('util.sub'), f:[['utilities_enabled',t('util.enabled')],['home_button08_icon',C('icon')],['home_button08_icon_color',C('icon_color')]], go:'utitilities_page'};
      case 'notif': return {t:t('notif.title'), s:t('notif.sub'), f:[['home_button04_icon',C('icon')],['home_button04_icon_color01',t('notif.read')],['home_button04_icon_color02',t('notif.unread')]]};
      case 'hw': return hw(a);
      case 'bpt': return {t:t('bpt.title', a), s:t('bpt.sub'), f:[['button_page'+N(a)+'_label',C('title')],['button_pages_icon_size',t('bpt.size')],['button_tap_behavior',t('bpt.tap')],['unavailable_behavior',t('bpt.unavail')]]};
      case 'bp': { const n = (a-1)*8 + +b, k = 'entity' + N(n); return {t:t('bp.title', a, b), s:t('common.field', k), f:[[k,C('entity')],[k+'_name',C('label')],[k+'_icon',C('icon')],[k+'_icon_color',C('icon_color')],[k+'_confirm',C('confirm')],[k+'_state_entity',t('common.state_entity'),t('bp.state_entity_hint')],[k+'_state_value',t('bp.state_value'),t('bp.state_value_hint')],[k+'_custom_action',t('bp.action')]]}; }
      case 'ept': return {t:t('ept.title', a), s:C('heading'), f:[['entity_page'+N(a)+'_label',C('title')],['entitypages_value_alignment',t('common.align')],['entitypages_show_entities_icons',t('ents.show_icons')]]};
      case 'ep': { const n = (a-1)*8 + +b, k = 'entities_entity' + N(n); return {t:t('ep.title', a, b), s:t('common.field', k), f:[[k,C('entity')],[k+'_name',C('label')],[k+'_icon',C('icon')]]}; }
      case 'modes': return {t:t('modes.title'), s:'', x: a === 'wh' ? t('modes.wh') : t('modes.cl'), f:[]};
      case 'clb': { const k = 'climate_button0' + a; return {t: a == 8 ? t('clb.title_left') : t('clb.title_right'), s:t('clb.sub'), f:[[k,C('entity')],[k+'_icon',C('icon')],[k+'_icon_color',C('icon_color')],[k+'_hold_custom_action',t('clb.hold')],['climate_page_button_font_size',t('clb.size')]]}; }
      case 'cv': { const k = a + '_value0' + b; return {t:t('cv.title', t('page.' + a), b), s:t('cv.sub'), f:[[k,C('entity')],[k+'_icon',C('icon')],[k+'_icon_color',C('icon_color')],[k+'_label_color',C('text_color')]]}; }
      case 'whhead': return {t:t('page.water_heater'), s:'', x:t('whhead.text'), f:[], go:'water_heater_page_settings'};
      case 'huhead': return {t:t('page.humidifier'), s:'', x:t('huhead.text'), f:[], go:'humidifier_page_settings'};
      case 'ut': {
        if (a === 'title') return {t:t('ut.head_title'), s:t('ut.head_sub'), f:[[P1+'label',C('title')],[P1+'icon',t('ut.head_icon')],['utilities_page_cursor_width',t('ut.cursor')],['utilities_enabled',t('util.enabled')],['home_button08_icon',t('ut.home_icon')],['home_button08_icon_color',t('ut.home_icon_color')]]};
        const q = a === 'g' ? P1 + 'group0' + b + '_' : P1 + a + '_', nm = a === 'g' ? t('ut.group', b) : a === 'grid' ? t('ut.grid') : t('ut.house');
        const f = [[q+'label',C('label')],[q+'icon',C('icon')],[q+'value1',t('ut.v1')],[q+'value2',t('ut.v2')],[q+'color',C('color')]];
        if (a === 'g') f.push([q+'line_reference',t('ut.line_ref')],[q+'line_inverted',t('ut.line_inv')]);
        if (a === 'grid') f.push([P1+'main_line_reference',t('ut.main_ref')],[P1+'main_line_inverted',t('ut.main_inv')]);
        return {t:t('ut.node_title', nm), s: a === 'g' ? t('ut.group_sub') : '', f};
      }
      case 'ss': return {t:t('ss.title'), s:t('ss.sub'), f:[['screensaver_display_time',t('ss.show_time')],['screensaver_display_time_font_size',t('ss.font')],['screensaver_display_time_font_color',t('ss.font_color')],['screensaver_background_color',t('ss.bg')],['wake_up_sensors',t('ss.wake'),t('ss.wake_hint')]]};
      case 'sec': { const x = SCH.find(q => q.id === a) || SCH[0]; return {t:x.n, s:t('sec.sub', x.k.length), f:x.k.map(([k,,l]) => [k,l,LANG === 'en' ? KT[k]?.d : undefined])}; }
      case 'gen': return {t:t('gen.title'), s: BP_NAME, f:[['@alias',t('gen.alias')],['@description',t('gen.description')],['nspanel_name',t('gen.device')],['date_format',t('common.date_format')],['time_format',t('common.time_format')],['temperature_unit',t('gen.temp_unit')],['decimal_separator',t('gen.decimal')],['compact_unit_display',t('gen.compact')],['icon_color_fallback_on',t('gen.fb_on')],['icon_color_fallback_off',t('gen.fb_off')]], go:'advanced_settings'};
    }
    return {t:'', s:'', f:[]};
  }
  const OPTS = {
    date_format: () => (KT.date_format?.o || []).map(([v]) => [v, strf(v)]),
    time_format: () => (KT.time_format?.o || []).map(([v]) => [v, strf(v)]),
    decimal_separator: () => [['.',t('opt.dot')],[',',t('opt.comma')]],
    climate_chip_visibility: () => [['active_only',t('opt.active_only')],['always',t('opt.always')],['never',t('opt.never')]],
    entitypages_value_alignment: () => [['0',t('opt.left')],['1',t('opt.center')],['2',t('opt.right')]],
    left_button_hold_select: () => [['Default',t('opt.default')],['Custom Action',t('opt.custom_action')]],
    right_button_hold_select: () => [['Default',t('opt.default')],['Custom Action',t('opt.custom_action')]],
  };
  const optsOf = k => OPTS[k] ? OPTS[k]() : (KT[k]?.o || []);
  const TMAP = k => { const x = KT[k]; if (!x) return 'text'; return ({entity: x.m ? 'entities' : 'entity', color_rgb:'color', boolean:'bool', select: x.m ? 'multi' : 'select', number:'number', action:'action', duration:'duration', device:'device', icon:'icon', text:'text'})[x.t] || 'text'; };

  /* ----- entity picker: rich list like Home Assistant's own ----- */
  const filtOf = k => { const f = KT[k]?.filter; return f ? (Array.isArray(f) ? f : [f]) : []; };
  function entCands(k) {
    const fl = filtOf(k);
    const ok = s => !fl.length || fl.some(x => {
      const d = x.domain ? [].concat(x.domain) : null, c = x.device_class ? [].concat(x.device_class) : null;
      return (!d || d.includes(s.entity_id.split('.')[0])) && (!c || c.includes(s.attributes.device_class));
    });
    return Object.values(H().states).filter(ok).map(s => entInfo(s.entity_id)).sort((a,b) => a.name.localeCompare(b.name, LANG));
  }
  function entInfo(e) {
    const h = H(), s = st(e), r = (h.entities || {})[e] || {};
    const dev = r.device_id && (h.devices || {})[r.device_id];
    const aid = r.area_id || (dev && dev.area_id), area = aid && (h.areas || {})[aid];
    const info = {e, s, name: (s && s.attributes.friendly_name) || r.name || e, dev: dev ? (dev.name_by_user || dev.name || '') : '', area: area ? area.name : ''};
    info.q = [info.name, e, info.dev, info.area].join(' ').toLowerCase();
    return info;
  }
  const hasStateIcon = () => !!customElements.get('ha-state-icon');
  const entIco = x => hasStateIcon() && x.s ? `<ha-state-icon data-si="${esc(x.e)}"></ha-state-icon>` : I(icon('', x.e, 'help-circle-outline'), 22);
  function entRow(x, cls, i) {
    const sub = [x.area, x.dev && x.dev !== x.name ? x.dev : ''].filter(Boolean).join(' · ');
    return `<div class="eo ${cls}" ${cls === 'cur' ? '' : `role="option" data-pick="${esc(x.e)}" data-i="${i}"`}><span class="eo-i">${entIco(x)}</span><span class="eo-t"><b>${esc(x.name)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}<code>${esc(x.e)}</code></span><span class="eo-v">${esc(val(x.e))}</span></div>`;
  }
  function hydrate(n) { n.querySelectorAll('ha-state-icon[data-si]').forEach(el => { el.hass = H(); el.stateObj = st(el.dataset.si); }); }
  function entHint(v) { if (!v) return ''; return st(v) ? entRow(entInfo(v), 'cur') : `<span class="err">${esc(t('field.entity_missing'))}</span>`; }
  function filtText(k) {
    const fl = filtOf(k); if (!fl.length) return '';
    return fl.map(x => [].concat(x.domain || []).join('/') + (x.device_class ? ' (' + [].concat(x.device_class).join('/') + ')' : '')).filter(Boolean).join(', ');
  }
  const EMAX = 60;
  let ePick = null;
  function entOpen(f, full) {
    const k = f.dataset.k, box = root.getElementById('el_' + k); if (!box) return;
    const words = full ? [] : f.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const all = entCands(k), L = words.length ? all.filter(x => words.every(w => x.q.includes(w))) : all;
    ePick = {f, k, box, L: L.slice(0, EMAX), a: -1};
    const ft = filtText(k);
    box.innerHTML = (ft ? `<div class="em">${esc(t('field.entity_filter', ft))}</div>` : '') +
      (L.length ? ePick.L.map((x, i) => entRow(x, '', i)).join('') : `<div class="em">${esc(t('field.entity_none'))}</div>`) +
      (L.length > EMAX ? `<div class="em">${esc(t('field.entity_more', L.length - EMAX))}</div>` : '');
    box.hidden = false; f.setAttribute('aria-expanded', 'true'); hydrate(box);
  }
  function entClose() { if (!ePick) return; ePick.box.hidden = true; ePick.f.setAttribute('aria-expanded', 'false'); ePick = null; }
  function entMove(d) {
    if (!ePick || !ePick.L.length) return;
    ePick.a = (ePick.a + d + ePick.L.length) % ePick.L.length;
    ePick.box.querySelectorAll('.eo').forEach(n => n.classList.toggle('act', +n.dataset.i === ePick.a));
    const n = ePick.box.querySelector('.eo.act'); if (n) n.scrollIntoView({block: 'nearest'});
  }
  function entPick(e) {
    if (!ePick) return; const f = ePick.f;
    f.value = e; f.dispatchEvent(new Event('input', {bubbles: true})); entClose();
  }

  /* ----- preview: layouts come from NSPanel Easy's HMI sources (layouts.json) ----- */
  const MODELS = {eu:{o:'landscape', keys:'below', labels:true}, us:{o:'portrait', keys:'below', labels:true}, usl:{o:'landscape', keys:'right', labels:false}, usll:{o:'landscape', keys:'left', labels:false}};
  const MODEL_TEXT = {'NSPanel EU':'eu', 'NSPanel US':'us', 'NSPanel US Landscape':'usl', 'NSPanel US Landscape (buttons on the left)':'usll'};
  let modelPref = 'auto';
  try { modelPref = localStorage.getItem('nspee-model') || 'auto'; } catch (e) {}
  function detectModel() {
    const dev = S && S.inputs.nspanel_name; if (!dev) return null;
    const ents = H().entities || {};
    for (const [eid, en] of Object.entries(ents)) {
      if (en.device_id !== dev || !eid.startsWith('select.')) continue;
      const s = H().states[eid];
      if (s && MODEL_TEXT[s.state]) return MODEL_TEXT[s.state];
    }
    return null;
  }
  const modelKey = () => modelPref !== 'auto' && MODELS[modelPref] ? modelPref : (detectModel() || 'eu');
  const MOD = () => MODELS[modelKey()];
  const LO = () => LAYOUTS[MOD().o];
  let PG = 'home';
  const L = n => (LO().pages[PG] || {})[n] || [0,0,0,0];
  const has = n => !!(LO().pages[PG] || {})[n];

  const scr = $('scr');
  const fit = () => { const [w] = LO().size; scr.style.transform = `scale(${$('glass').clientWidth / w})`; };
  new ResizeObserver(fit).observe($('glass'));
  const box = (x,y,w,h) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const bx = n => box(...L(n));
  const cls = id => 'h' + (cur.el === id ? ' sel' : '');
  const T = (n,s,inner,id) => `<div class="c${id ? ' ' + cls(id) : ''}" ${id ? `data-el="${id}"` : ''} style="${bx(n)};${s}">${inner}</div>`;
  const TB = (b,s,inner,id) => `<div class="c${id ? ' ' + cls(id) : ''}" ${id ? `data-el="${id}"` : ''} style="${box(...b)};${s}">${inner}</div>`;
  const cell = (id,n,name,color,size,filled,extra='') => `<div class="c ${cls(id)}${filled ? '' : ' dash'}" data-el="${id}" style="${bx(n)};justify-content:center;${extra}">${filled ? I(name, size, color) : ''}</div>`;
  const union = (...ns) => { const r = ns.filter(has).map(L); const x = Math.min(...r.map(q => q[0])), y = Math.min(...r.map(q => q[1])); return [x, y, Math.max(...r.map(q => q[0]+q[2])) - x, Math.max(...r.map(q => q[1]+q[3])) - y]; };
  const back = () => has('button_back') ? T('button_back','justify-content:center;color:#848284',I('chevron-left',32)) : '';
  const pidx = p => has('page_index') ? T('page_index','justify-content:center;font-size:14px;color:#848284',`${p}/4`) : '';

  function pHome() {
    PG = 'home';
    let h = ''; const now = new Date(), cs = FONT[g('chip_font_size')] || 24;
    h += cell('relay:1','chip_relay1',icon(g('relay01_icon')),rgb(g('relay01_icon_color')) || '#cecfce',cs,true,'opacity:.55');
    h += cell('relay:2','chip_relay2',icon(g('relay02_icon')),rgb(g('relay02_icon_color')) || '#cecfce',cs,true,'opacity:.55');
    h += cell('climchip:','chip_climate','thermostat','#ff9800',cs,!!raw('climate'));
    for (let i = 1; i <= 7; i++) { const k = 'chip' + N(i), e = raw(k), on = e && (isOn(e) !== !!g(k+'_inverted') || !live); h += cell('chip:'+i,'chip'+N(i),icon(g(k+'_icon'),e),rgb(g(k+'_icon_color')) || '#cecfce',cs,!!e,on ? '' : 'opacity:.35'); }
    for (let i = 1; i <= 4; i++) h += valRow(i);
    h += T('bt_icon','justify-content:center',I('bluetooth',22,'#009ee7')) + T('wifi_icon','justify-content:center',I('wifi',22,'#848284'));
    h += T('weather','justify-content:center', raw('weather_entity') ? `<img src="${SUN}" width="100" height="100" alt="">` : `<span class="ph" style="font-size:15px">${esc(t('prev.weather'))}</span>`, 'weather:');
    const tf = FONT[g('home_outdoor_temp_font')] || 36, ot = raw('outdoortemp'), os = st(ot);
    h += T('outdoor_temp',`font-size:${tf}px;color:${rgb(g('home_outdoor_temp_label_color'))};${g('home_outdoor_temp_visible') === false ? 'opacity:.25' : ''}`, ot ? (os ? num(os.state) + '°' : '–') : `<span class="ph" style="font-size:15px">${esc(t('prev.outdoor'))}</span>`,'outdoor:');
    const tfm = g('time_format'), pm = /%p/.test(tfm);
    h += T('time',`justify-content:center;font-size:${pm ? 52 : 64}px;color:${rgb(g('time_label_color'))}`, esc(strf(tfm,now).replace(/\s?[AP]M\s?/,'')),'clock:');
    if (pm) h += T('meridiem','font-size:18px', now.getHours() < 12 ? 'AM' : 'PM');
    h += T('date',`justify-content:center;font-size:24px;color:${rgb(g('date_label_color'))}`, esc(strf(g('date_format'),now)),'clock:');
    const it = raw('indoortemp'), is = st(it), ce = st(raw('climate'));
    const itv = is ? (is.attributes.current_temperature ?? is.state) : ce ? ce.attributes.current_temperature : null;
    const [ix] = L('indr_temp_icon'), [,,iw] = L('indr_temp_icon');
    h += TB(union('indr_temp_icon','indr_temp'),`gap:0;${g('home_indoor_temp_visible') === false ? 'opacity:.25' : ''}`,`<span style="width:${iw}px;display:grid;place-items:center">${I(icon(g('home_indoor_temp_icon')),30,rgb(g('home_indoor_temp_icon_color')))}</span><span style="font-size:34px;color:${rgb(g('home_indoor_temp_label_color'))}">${itv != null ? num(itv) + '°' : '21' + (g('decimal_separator') || '.') + '5°'}</span>`,'indoor:'); void ix;
    const cbs = FONT[g('custom_buttons_font_size')] || 32;
    for (let n = 1; n <= 6; n++) { const e = raw('home_custom_button'+N(n)); h += cell('cb:'+n,'button'+N(n),icon(g('home_custom_button'+N(n)+'_icon'),e),isOn(e) && e ? '#ffffff' : '#cecfce',cbs,!!e); }
    h += cell('util:','bt_utilities',icon(g('home_button08_icon')),rgb(g('home_button08_icon_color')),32,true,g('utilities_enabled') ? '' : 'opacity:.3');
    h += cell('notif:','bt_notific',icon(g('home_button04_icon')),rgb(g('home_button04_icon_color02')),32,true,'opacity:.6');
    h += cell('qr:','bt_qrcode',icon(g('home_button05_icon')),rgb(g('home_button05_icon_color')),32,true);
    h += cell('ents:','bt_entities',icon(g('home_button06_icon')),rgb(g('home_button06_icon_color')),32,true);
    h += cell('cb:7','button07',icon(g('home_custom_button07_icon'),raw('alarm')),'#cecfce',cbs,!!raw('alarm'));
    if (MOD().labels) h += hwLabel('left') + hwLabel('right');
    return h;
  }
  function valRow(i) {
    const k = 'home_value' + N(i), e = raw(k), id = 'val:' + i, b = union('value'+N(i),'value'+N(i)+'_icon');
    if (!e) return `<div class="c ${cls(id)} dash" data-el="${id}" style="${box(...b)};justify-content:center"><span class="ph" style="font-size:13px">${esc(t('prev.value', i))}</span></div>`;
    const [tx] = L('value'+N(i)), [ix,,iw] = L('value'+N(i)+'_icon');
    const txt = `<span style="font-size:21px;color:${rgb(g(k+'_label_color'))}">${esc(val(e)).slice(0,14)}</span>`, ic = `<span style="width:${iw}px;display:grid;place-items:center">${I(icon(g(k+'_icon'),e),21,rgb(g(k+'_icon_color')))}</span>`;
    return `<div class="c ${cls(id)}" data-el="${id}" style="${box(...b)};justify-content:${ix < tx ? 'flex-start' : 'flex-end'};gap:2px">${ix < tx ? ic + txt : txt + ic}</div>`;
  }
  function hwLabel(s) {
    const p = s + '_button_', ic = g(p+'label_type') === 'Icon', nm = raw(p+'name') || (ic ? '' : t('prev.relay', s === 'left' ? 1 : 2));
    return T(s + '_bt_text',`justify-content:center;font-size:16px;color:${rgb(g(p+'color'))}`, ic ? I(icon(g(p+'icon'),raw(p+'entity'),'gesture-tap'),20) : esc(nm).slice(0,10),'hw:'+s);
  }
  function pButtons(p) {
    PG = 'buttonpage01';
    let h = T('page_label','font-size:24px;color:#c6c3c6', esc(raw('button_page'+N(p)+'_label') || '') || `<span class="ph" style="font-size:15px">${esc(t('prev.page_title', p))}</span>`,'bpt:'+p) + back() + pidx(p);
    const isz = FONT[g('button_pages_icon_size')] || 32;
    for (let b = 1; b <= 8; b++) {
      const n = (p-1)*8 + b, k = 'entity' + N(n), e = raw(k), id = `bp:${p}:${b}`, B = 'button' + N(b), [px, py] = L(B + 'pic');
      const rel = c => { const [x, y, w, hh] = L(B + c); return `left:${x-px}px;top:${y-py}px;width:${w}px;height:${hh}px`; };
      if (!e) { h += `<div class="bt free ${cls(id)}" data-el="${id}" style="${bx(B+'pic')};display:grid;place-items:center"><span class="ph">${I('plus',30)}</span></div>`; continue; }
      const se = raw(k+'_state_entity'), sv = raw(k+'_state_value');
      const on = !live || (se ? (sv ? st(se)?.state === sv : isOn(se)) : isOn(e));
      h += `<div class="bt ${on ? 'on ' : ''}${cls(id)}" data-el="${id}" style="${bx(B+'pic')}"><div class="i" style="${rel('icon')}">${I(icon(g(k+'_icon'),e),isz,rgb(g(k+'_icon_color')) || '#0080f8')}</div><div class="v" style="${rel('bri')}">${esc(on ? bri(e) : '')}</div><div class="t" style="${rel('text')}">${esc(raw(k+'_name') || short(e))}</div></div>`;
    }
    return h;
  }
  function pEntities(p) {
    PG = 'entitypage01';
    let h = T('page_label','font-size:24px;color:#c6c3c6', esc(raw('entity_page'+N(p)+'_label') || '') || `<span class="ph" style="font-size:15px">${esc(t('prev.entity_page_title', p))}</span>`,'ept:'+p) + back() + pidx(p);
    const al = ['flex-start','center','flex-end'][+g('entitypages_value_alignment') || 0], si = g('entitypages_show_entities_icons') !== false;
    for (let r = 1; r <= 8; r++) {
      const n = (p-1)*8 + r, k = 'entities_entity' + N(n), e = raw(k), id = `ep:${p}:${r}`, V = 'value' + N(r);
      const [ix,,iw] = L(V+'_icon'), [lx,,lw] = L(V+'_label'), [vx] = L(V);
      h += `<div class="c ${cls(id)}${e ? '' : ' dash'}" data-el="${id}" style="${box(...union(V+'_icon',V+'_label',V))};gap:0">${e ? `<span style="width:${iw}px;display:grid;place-items:center;${si ? '' : 'visibility:hidden'}">${I(icon(g(k+'_icon'),e),21,'#cecfce')}</span><span style="margin-left:${lx-ix-iw}px;width:${lw}px;font-size:21px;color:#cecfce;overflow:hidden;text-overflow:ellipsis">${esc(raw(k+'_name') || short(e))}</span><span style="margin-left:${vx-lx-lw}px;flex:1;display:flex;justify-content:${al};font-size:21px;color:#cecfce;overflow:hidden">${esc(val(e))}</span>` : `<span class="ph" style="font-size:14px;padding-left:40px">${esc(t('prev.row', r))}</span>`}</div>`;
    }
    return h;
  }
  const head = (ic, label, id, icN = 'target_icon', lbN = 'page_label') => T(icN,'justify-content:center',I(ic,30),id) + T(lbN,'font-size:22px;color:#c6c3c6',esc(label),id) + back();
  function vals4(pre) {
    let h = '';
    for (let n = 1; n <= 4; n++) {
      const k = pre + '_value0' + n, e = raw(k), id = `cv:${pre}:${n}`, V = 'value0' + n, [,,iw] = L(V + '_icon');
      h += `<div class="c ${cls(id)}${e ? '' : ' dash'}" data-el="${id}" style="${box(...union(V+'_icon',V))};gap:2px">${e ? `<span style="width:${iw}px;display:grid;place-items:center">${I(icon(g(k+'_icon'),e),21,rgb(g(k+'_icon_color')))}</span><span style="font-size:19px;color:${rgb(g(k+'_label_color'))}">${esc(val(e)).slice(0,8)}</span>` : `<span class="ph" style="font-size:13px;width:100%;text-align:center">${esc(t('prev.value', n))}</span>`}</div>`;
    }
    return h;
  }
  const knob = (sl, frac) => { const [x,y,w,hh] = L(sl); return `<div style="position:absolute;left:${x + Math.max(0,Math.min(1,frac)) * (w - 20)}px;top:${y + hh/2 - 10}px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(0,0,0,.6)"></div>`; };
  function pClimate() {
    PG = 'climate';
    const ce = raw('climate'), s = st(ce), a = s ? s.attributes : {};
    let h = head('thermostat', ce ? short(ce) : t('prev.thermostat'), 'clhead:');
    h += T('current_temp','justify-content:center;font-size:46px', a.current_temperature != null ? num(a.current_temperature) + ' °C' : '–', 'clhead:');
    const fs = FONT[g('climate_page_button_font_size')] || 32;
    [8,9].forEach(n => { const k = 'climate_button0' + n, e = raw(k); h += cell('clb:'+n,'button0'+n,icon(g(k+'_icon'),e),rgb(g(k+'_icon_color')),fs,!!e); });
    h += vals4('climate');
    const tt = a.temperature, mn = a.min_temp ?? 7, mx = a.max_temp ?? 35;
    h += T('target_high','justify-content:flex-end;font-size:34px', tt != null ? num(tt) + '°' : '–', 'clhead:');
    h += T('preset_button','justify-content:center', I('leaf',30,'#9a9a9a')) + knob('climateslider', tt != null ? (tt - mn) / (mx - mn) : .6);
    const modes = a.hvac_modes || ['heat','off'], ic = {auto:'calendar-sync',heat_cool:'autorenew',heat:'fire',cool:'snowflake',dry:'water-percent',fan_only:'fan',off:'power'}, col = {heat:'#ff5722',cool:'#03a9f4',heat_cool:'#ff9800',auto:'#4caf50',dry:'#ff9800',fan_only:'#00bcd4',off:'#9e9e9e'};
    ['auto','heat_cool','heat','cool','dry','fan_only','off'].forEach((m,i) => { const hv = modes.includes(m), act = s && s.state === m; h += T('button0'+(i+1),`justify-content:center;${hv ? '' : 'opacity:.15'}`, I(ic[m],32, act ? col[m] : '#5c5c5c'), 'modes:cl'); });
    return h;
  }
  function pWater() {
    PG = 'water_heater';
    let h = head('water-boiler',t('prev.water'),'whhead:') + T('current_temp','justify-content:center;font-size:46px','48 °C','whhead:') + vals4('water_heater');
    h += T('target','justify-content:flex-end;font-size:34px','52°','whhead:') + knob('slider', .7);
    ['water-boiler','leaf','lightning-bolt','fire','heat-pump','heat-wave','speedometer','power'].forEach((n,i) => { h += T('button0'+(i+1),'justify-content:center', I(n,32,i == 1 ? '#4caf50' : '#5c5c5c'), 'modes:wh'); });
    return h;
  }
  function pHumid() {
    PG = 'climate';
    return head('air-humidifier',t('prev.humid'),'huhead:') + T('current_temp','justify-content:center;font-size:46px','54 %','huhead:') + vals4('humidifier') + T('target_high','justify-content:flex-end;font-size:34px','50 %','huhead:') + knob('climateslider', .5);
  }
  function pUtil() {
    PG = 'utilities';
    const P1 = 'utilities_page01_', col = q => rgb(g(q+'color')) || '#c0c0c0';
    let h = head(icon(g(P1+'icon')), g(P1+'label') || '', 'ut:title', 'title_icon', 'title');
    const node = (id, q, n, vis) => {
      const lab = raw(q+'label') ?? g(q+'label') ?? '', e1 = raw(q+'value1'), e2 = raw(q+'value2'), on = vis || lab || e1, c = col(q);
      const al = L(n)[0] < L(n+'_icon')[0] ? 'flex-end' : 'flex-start';
      let r = T(n+'_icon',`justify-content:center;${on ? '' : 'opacity:.18'}`, I(icon(g(q+'icon'),'','circle-outline'),42,c), id);
      r += T(n+'_label',`justify-content:center;font-size:15px;color:#c6c3c6;${on ? '' : 'opacity:.25'}`, esc(lab || (on ? '' : '+')), id);
      if (on) r += T(n,`justify-content:${al};font-size:15px;color:${c}`, esc(e1 ? val(e1) : '–'), id) + T(n+'b',`justify-content:${al};font-size:15px;color:#c6c3c6`, esc(e2 ? val(e2) : ''), id);
      return r;
    };
    const ln = (n, q, on) => `<div style="position:absolute;${bx(n)};background:${on ? col(q) : 'rgba(255,255,255,.08)'};border-radius:2px"></div>`;
    const G = i => P1 + 'group0' + i + '_', gon = i => !!(raw(G(i)+'label') || raw(G(i)+'value1'));
    h += ln('home_line', P1+'home_', true);
    for (let i = 1; i <= 6; i++) h += ln('group0'+i+'_line', G(i), gon(i));
    h += node('ut:grid', P1+'grid_', 'grid', true) + node('ut:home', P1+'home_', 'home', true);
    for (let i = 1; i <= 6; i++) h += node('ut:g:'+i, G(i), 'group0'+i, false);
    return h;
  }
  function pQr() {
    PG = 'qrcode';
    let h = head(icon(g('home_button05_icon')), raw('qrcode_label') || t('qr.title'), 'qr:', 'icon_state');
    const txt = String(raw('qrcode_value') || raw('qrcode_entity') || 'NSPanel'); let seed = 0; for (const ch of txt) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296; let m = ''; const Q = 25, [,,qw] = L('qr'), c = qw / Q;
    for (let y = 0; y < Q; y++) for (let x = 0; x < Q; x++) {
      const fx = x >= Q-7 ? x-(Q-7) : x, fy = y >= Q-7 ? y-(Q-7) : y, fin = (x < 7 || x >= Q-7) && (y < 7 || y >= Q-7) && !(x >= Q-7 && y >= Q-7);
      const on = fin ? (fx == 0 || fy == 0 || fx == 6 || fy == 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4)) : rnd() < .47;
      if (on) m += `<rect x="${x*c}" y="${y*c}" width="${c+.3}" height="${c+.3}"/>`;
    }
    return h + `<div class="c ${cls('qr:')}" data-el="qr:" style="${bx('qr')};background:#fff"><svg width="${qw}" height="${qw}" viewBox="0 0 ${qw} ${qw}" fill="#000">${m}</svg></div>`;
  }
  function pNotif() {
    PG = 'notification';
    return T('notifi_label','font-size:24px;color:#c6c3c6',esc(t('prev.notif_title')),'notif:') + back()
      + T('notifi_text01','align-items:flex-start;white-space:normal;font-size:24px;line-height:1.3',esc(t('prev.notif_text')),'notif:')
      + T('bt_accept','justify-content:center',I('check',46,'#00ff42'),'notif:') + T('bt_clear','justify-content:center',I('close',46,'#ff0000'),'notif:');
  }
  function pSaver() {
    PG = 'screensaver';
    const [w, hh] = LO().size, bg = rgb(g('screensaver_background_color')) || '#000', fc = rgb(g('screensaver_display_time_font_color')) || '#404040', fs = Math.min(FONT[g('screensaver_display_time_font_size')] || 72, 112), now = new Date();
    let h = `<div class="c ${cls('ss:')}" data-el="ss:" style="${box(0,0,w,hh)};background:${bg};justify-content:center;flex-direction:column">`;
    h += g('screensaver_display_time') ? `<div style="font-size:${fs}px;color:${fc};line-height:1">${pad(now.getHours())}</div><div style="font-size:${fs}px;color:${fc};line-height:1">${pad(now.getMinutes())}</div>` : `<span style="color:#444;font-size:15px;white-space:normal;text-align:center;padding:20px">${esc(t('prev.saver_off'))}</span>`;
    return h + '</div>';
  }
  const MORE = [['cl',pClimate,'bg_climate'],['wh',pWater,'bg_climate'],['hu',pHumid,'bg_climate'],['ut',pUtil,'bg'],['qr',pQr,'bg'],['no',pNotif,'bg'],['ss',pSaver,'']];
  const MFIRST = {cl:'clhead:',wh:'whhead:',hu:'huhead:',ut:'ut:title',qr:'qr:',no:'notif:',ss:'ss:'};

  function draw() {
    const A = cur.view === 'all';
    $('pv').hidden = A; $('note').hidden = A; $('secs').hidden = !A;
    if (A) { $('secs').innerHTML = SCH.map(x => { const n = x.k.filter(([k]) => !isEmpty(S.inputs[k])).length; return `<button data-sec="${x.id}" aria-pressed="${cur.el === 'sec:' + x.id}"><span>${esc(x.n)}</span><b class="${n ? '' : 'z'}">${n}</b></button>`; }).join(''); return; }
    const mk = modelKey(), m = MODELS[mk], [w, hh] = LO().size, as = ASSETS[m.o];
    $('pv').className = 'panel m-' + mk;
    scr.style.width = w + 'px'; scr.style.height = hh + 'px';
    $('glass').style.aspectRatio = `${w} / ${hh}`;
    fit();
    const M = MORE.find(x => x[0] === cur.sub) || MORE[0];
    scr.style.backgroundImage = cur.view === 'more' ? (M[2] ? `url(${as[M[2]]})` : 'none') : `url(${as.bg})`;
    scr.innerHTML = cur.view === 'bp' ? pButtons(cur.page) : cur.view === 'ep' ? pEntities(cur.page) : cur.view === 'more' ? M[1]() : pHome();
    root.querySelectorAll('.key').forEach(k => { const s = k.dataset.el.split(':')[1], e = raw(s + '_button_entity'); k.classList.toggle('sel', cur.el === k.dataset.el); k.textContent = e ? short(e) : t('prev.relay', s === 'left' ? 1 : 2); });
  }

  function nav() {
    const V = ['home','bp','ep','more','all'];
    $('seg').innerHTML = V.map(k => `<button class="tab" data-view="${k}" aria-pressed="${cur.view === k}">${esc(t('nav.' + k))}</button>`).join('') + `<button class="tab" data-el="gen" aria-pressed="${cur.el === 'gen'}">${esc(t('nav.general'))}</button>`;
    let s2;
    if (cur.view === 'more') s2 = MORE.map(([k]) => `<button class="tab" data-sub="${k}" aria-pressed="${cur.sub === k}">${esc(t('more.' + k))}</button>`).join('');
    else if (cur.view === 'all') s2 = esc(t('nav.hint_all', Object.keys(KT).length));
    else if (cur.view === 'home') s2 = esc(t('nav.hint_home'));
    else s2 = [1,2,3,4].map(p => `<button class="tab" data-pg="${p}" aria-pressed="${cur.page === p}">${esc(raw((cur.view === 'bp' ? 'button_page' : 'entity_page') + N(p) + '_label') || t('nav.page', p))}</button>`).join('');
    if (cur.view !== 'all') {
      const det = detectModel();
      s2 += `<span class="opts"><select id="mdl" class="in mini" aria-label="${esc(t('model.label'))}"><option value="auto" ${modelPref === 'auto' ? 'selected' : ''}>${esc(t('model.auto', t('model.' + (det || 'eu')) + (det ? '' : ' ?')))}</option>${Object.keys(MODELS).map(k => `<option value="${k}" ${modelPref === k ? 'selected' : ''}>${esc(t('model.' + k))}</option>`).join('')}</select><label><input type="checkbox" id="tLive" ${live ? 'checked' : ''}> ${esc(t('nav.live'))}</label></span>`;
    }
    $('sub2').innerHTML = s2;
  }

  /* ----- inspector ----- */
  function field([k, label, hint]) {
    const isA = k[0] === '@', type = isA ? 'text' : TMAP(k), v = isA ? S[k.slice(1)] : raw(k), d = DEF[k], id = 'f_' + k.replace('@','');
    const tag = `<code>${esc(isA ? k.slice(1) : k)}</code>`;
    let inner = '', extra = '';
    if (type === 'bool') { const c = isEmpty(v) ? !!d : !!v; return `<label class="chk"><input type="checkbox" id="${id}" data-k="${k}" data-t="bool" ${c ? 'checked' : ''}><span>${esc(label)} ${tag}</span></label>`; }
    if (type === 'multi') { const o = optsOf(k), L = [].concat(isEmpty(v) ? (d ?? []) : v).map(String); return `<div class="fld"><span>${esc(label)} ${tag}</span><div class="mlt">${o.map(([a,b]) => `<label class="chk"><input type="checkbox" data-k="${k}" data-t="multi" value="${esc(a)}" ${L.includes(String(a)) ? 'checked' : ''}><span>${esc(b)}</span></label>`).join('')}</div>${hint ? `<small>${esc(hint)}</small>` : ''}</div>`; }
    if (type === 'select') { const o = optsOf(k), cv = isEmpty(v) ? (d ?? '') : v; inner = `<select class="in" id="${id}" data-k="${k}" data-t="select">${o.some(x => x[0] == cv) ? '' : `<option value="${esc(cv)}">${esc(cv)}</option>`}${o.map(([a,b]) => `<option value="${esc(a)}" ${a == cv ? 'selected' : ''}>${esc(b)}${/_format$/.test(k) ? '  ·  ' + esc(a) : ''}${a == d ? ' ' + esc(t('field.default_suffix')) : ''}</option>`).join('')}</select>`; }
    else if (type === 'device') { inner = `<select class="in" id="${id}" data-k="${k}" data-t="device"><option value="">${esc(t('field.pick_device'))}</option>${DEVICES.map(x => `<option value="${esc(x.id)}" ${x.id === v ? 'selected' : ''}>${esc(x.name)}${x.model ? ' · ' + esc(x.model) : ''}</option>`).join('')}${v && !DEVICES.some(x => x.id === v) ? `<option value="${esc(v)}" selected>${esc(v)}</option>` : ''}</select>`; hint = hint || t('field.devices_hint'); }
    else if (type === 'icon') { inner = `<div class="row"><span class="ico" id="pv_${k}">${I(icon(v || d, '', 'help'), 26)}</span><input class="in mono" id="${id}" data-k="${k}" data-t="icon" value="${esc(v || '')}" placeholder="${esc(d || 'mdi:lightbulb')}"></div>`; hint = hint || (t('field.icon_hint') + ' ' + (d ? t('field.default_val', d) : t('field.icon_entity'))); }
    else if (type === 'color') { const has = isRGB(v); inner = `<div class="row"><input type="color" class="col" id="${id}" data-k="${k}" data-t="color" value="${hex(has ? v : d)}"><span class="in mono" style="display:flex;align-items:center">${has ? '[' + v.join(', ') + ']' : isRGB(d) ? t('field.default') + ' [' + d.join(', ') + ']' : t('field.default')}</span>${has ? `<button class="clr" data-clr="${k}">${esc(t('field.default'))}</button>` : ''}</div><div class="sw">${SW.map(c => `<button style="background:rgb(${c})" data-sw="${k}" data-c="${c}" aria-label="Farbe ${c}"></button>`).join('')}</div>`; }
    else if (type === 'number') { const x = KT[k] || {}; inner = `<input type="number" class="in mono" id="${id}" data-k="${k}" data-t="number" ${x.mn != null ? `min="${x.mn}"` : ''} ${x.mx != null ? `max="${x.mx}"` : ''} value="${esc(v ?? '')}" placeholder="${esc(d ?? '')}">`; if (d != null) hint = (hint ? hint + ' ' : '') + t('field.default_val', d); }
    else if ((type === 'entity' || type === 'entities') && HASEL && KT[k]) {
      return `<div class="fld"><span>${esc(label)} ${tag}</span><div class="hs" data-hs="${esc(k)}"></div>${hint ? `<small>${esc(hint)}</small>` : ''}</div>`;
    }
    else if (type === 'entities') { inner = `<textarea class="in mono" id="${id}" data-k="${k}" data-t="entities" spellcheck="false" placeholder="binary_sensor.bewegung_flur">${esc([].concat(v || []).join('\n'))}</textarea>`; hint = (hint ? hint + ' ' : '') + t('field.entities_hint'); }
    else if (type === 'action') { inner = `<textarea class="in mono" id="${id}" data-k="${k}" data-t="action" spellcheck="false" rows="6" placeholder="- action: light.toggle&#10;  target:&#10;    entity_id: light.wohnzimmer">${esc(isEmpty(v) ? '' : YAML.dump(v, {lineWidth: -1}))}</textarea>`; hint = (hint ? hint + ' ' : '') + t('field.action_hint'); }
    else if (type === 'duration') { const o = (v && typeof v === 'object') ? v : {}; inner = `<div class="dur">${[['hours',t('field.hours')],['minutes',t('field.minutes')],['seconds',t('field.seconds')]].map(([p,l]) => `<label>${l}<input type="number" min="0" class="in mono" data-k="${k}" data-t="dur" data-p="${p}" value="${esc(o[p] ?? '')}"></label>`).join('')}</div>`; }
    else if (type === 'entity') {
      inner = `<div class="ep"><input class="in mono" id="${id}" data-k="${k}" data-t="entity" value="${esc(v ?? '')}" placeholder="${esc(t('field.entity_search'))}" role="combobox" aria-expanded="false" aria-controls="el_${k}" autocomplete="off" spellcheck="false"><div class="el" id="el_${k}" role="listbox" hidden></div></div>`;
      extra = `<div data-hint="${esc(k)}">${entHint(v)}</div>`;
    }
    else { const big = isA && k === '@description'; inner = big ? `<textarea class="in" id="${id}" data-k="${k}" data-t="text" rows="2">${esc(v ?? '')}</textarea>` : `<input class="in" id="${id}" data-k="${k}" data-t="text" value="${esc(v ?? '')}" ${typeof d === 'string' && d ? `placeholder="${esc(t('field.default_val', d))}"` : ''}>`; }
    return `<label class="fld" for="${id}"><span>${esc(label)} ${tag}</span>${inner}${extra}${hint ? `<small>${esc(hint)}</small>` : ''}</label>`;
  }
  function insp() {
    const d = def(cur.el);
    const gs = d.go || (cur.el.startsWith('sec:') ? '' : KSEC[(d.f.find(f => KSEC[f[0]]) || [])[0]]);
    $('insp').innerHTML = `<h2>${esc(d.t)}</h2>${d.s ? `<p class="s">${esc(d.s)}</p>` : ''}${d.x ? `<p class="hint">${esc(d.x)}</p>` : ''}${d.f.filter(f => f[0][0] === '@' || KT[f[0]]).map(field).join('')}${gs && SCH.some(s => s.id === gs) ? `<button class="btn" data-go="${gs}"><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${esc(t('field.all_fields', SECN(gs)))}</button>` : ''}`;
    ePick = null; hydrate($('insp')); mountSel();
  }
  /* Home Assistant's own selector (same look and blueprint filters as in HA); own picker is the fallback. */
  function mountSel() {
    $('insp').querySelectorAll('[data-hs]').forEach(n => {
      const k = n.dataset.hs, x = KT[k], el = document.createElement('ha-selector');
      el.hass = H(); el.selector = x.sel; el.required = false;
      const v = raw(k); el.value = isEmpty(v) ? (x.m ? [] : '') : v;
      el.addEventListener('value-changed', ev => { ev.stopPropagation(); const nv = ev.detail.value; el.value = nv; put(k, nv ?? ''); });
      n.append(el);
    });
  }
  async function loadSel() {
    if (HASEL) return;
    try {
      const h = await window.loadCardHelpers?.();
      if (h) await h.createCardElement({type: 'tile', entity: 'sun.sun'});
      for (const c of ['hui-tile-card', 'hui-entities-card']) { try { await customElements.get(c)?.getConfigElement?.(); } catch (e) {} }
    } catch (e) {}
    await Promise.race([customElements.whenDefined('ha-selector'), new Promise(r => setTimeout(r, 5000))]);
    if (customElements.get('ha-selector')) { HASEL = true; if (S && !$('app').hidden) insp(); }
  }
  const SECN = id => (SCH.find(s => s.id === id) || {}).n || id;

  /* ----- yaml + backups ----- */
  function out() {
    if (!$('yamlBox').open) return;
    $('out').textContent = YAML.dump(buildConfig(), {lineWidth: -1, noRefs: true});
    const L = backups();
    $('bks').innerHTML = L.length ? L.map((b,i) => `<div class="bk"><span>${esc(new Date(b.t).toLocaleString(LANG))} · ${esc(b.cfg.alias || '')}</span><button class="btn" data-bk="${i}">${esc(t('yaml.load_backup'))}</button></div>`).join('') : `<p style="font-size:14px;color:var(--mute)">${esc(t('yaml.no_backups'))}</p>`;
  }

  /* ----- state changes ----- */
  function all() { nav(); draw(); insp(); out(); }
  function soft() { nav(); draw(); out(); }
  function put(k, v) {
    if (k[0] === '@') S[k.slice(1)] = v;
    else if (isEmpty(v) || (DEF[k] !== undefined && same(v, DEF[k])) || (v === false && DEF[k] === undefined)) delete S.inputs[k];
    else S.inputs[k] = v;
    setDirty(true); soft();
  }

  /* ----- events ----- */
  root.addEventListener('click', e => {
    const t = e.target;
    const v = t.closest('[data-view]'); if (v) { cur.view = v.dataset.view; cur.el = cur.view === 'home' ? 'clock:' : cur.view === 'bp' ? 'bpt:' + cur.page : cur.view === 'ep' ? 'ept:' + cur.page : cur.view === 'more' ? MFIRST[cur.sub] : 'sec:' + cur.sec; all(); return; }
    const sb = t.closest('[data-sub]'); if (sb) { cur.sub = sb.dataset.sub; cur.el = MFIRST[cur.sub]; all(); return; }
    const pg = t.closest('[data-pg]'); if (pg) { cur.page = +pg.dataset.pg; cur.el = (cur.view === 'bp' ? 'bpt:' : 'ept:') + cur.page; all(); return; }
    const sc = t.closest('[data-sec]'); if (sc) { cur.sec = sc.dataset.sec; cur.el = 'sec:' + cur.sec; all(); return; }
    const go = t.closest('[data-go]'); if (go) { cur.view = 'all'; cur.sec = go.dataset.go; cur.el = 'sec:' + cur.sec; all(); return; }
    const sw = t.closest('[data-sw]'); if (sw) { put(sw.dataset.sw, sw.dataset.c.split(',').map(Number)); insp(); return; }
    const c = t.closest('[data-clr]'); if (c) { put(c.dataset.clr, null); insp(); return; }
    const bk = t.closest('[data-bk]'); if (bk) { const b = backups()[+bk.dataset.bk]; if (b) { S = {alias: b.cfg.alias || '', description: b.cfg.description || '', inputs: clone(b.cfg.use_blueprint?.input || {})}; setDirty(true); all(); toast(t('toast.backup_loaded')); } return; }
    const el = t.closest('[data-el]'); if (el) { cur.el = el.dataset.el; if (cur.view === 'all' && !cur.el.startsWith('sec:')) cur.view = 'home'; all(); if (innerWidth < 900) $('insp').scrollIntoView({behavior:'smooth', block:'start'}); }
  });
  root.addEventListener('change', e => {
    const f = e.target;
    if (f.id === 'tLive') { live = f.checked; draw(); return; }
    if (f.id === 'mdl') { modelPref = f.value; try { localStorage.setItem('nspee-model', modelPref); } catch (err) {} draw(); return; }
    if (f.id === 'auto') {
      const v = f.value;
      if (dirty && !window.confirm(t('confirm.discard'))) { fillAutoSelect(); return; }
      if (v === '__add') startNew(); else if (v !== '__new') openAuto(v);
      return;
    }
  });
  $('insp').addEventListener('input', e => {
    const f = e.target, k = f.dataset.k; if (!k) return; const ty = f.dataset.t;
    if (ty === 'bool') return put(k, f.checked);
    if (ty === 'color') { const c = fromHex(f.value); put(k, c); const s = f.nextElementSibling; if (s) s.textContent = '[' + c.join(', ') + ']'; return; }
    if (ty === 'number') return put(k, f.value === '' ? '' : Number(f.value));
    if (ty === 'entities') { const L = f.value.split(/[\n,]/).map(x => x.trim()).filter(Boolean); return put(k, L); }
    if (ty === 'multi') return put(k, [...$('insp').querySelectorAll(`[data-t=multi][data-k="${k}"]:checked`)].map(x => x.value));
    if (ty === 'dur') { const q = p => +($('insp').querySelector(`[data-t=dur][data-k="${k}"][data-p="${p}"]`).value || 0); const o = {hours:q('hours'), minutes:q('minutes'), seconds:q('seconds')}; return put(k, o.hours || o.minutes || o.seconds ? o : ''); }
    if (ty === 'action') {
      const sm = f.closest('.fld').querySelector('small');
      try { const v = f.value.trim() ? YAML.load(f.value) : ''; f.classList.remove('bad'); if (sm) { sm.classList.remove('err'); sm.textContent = t('field.action_hint'); } return put(k, v ?? ''); }
      catch (err) { f.classList.add('bad'); if (sm) { sm.classList.add('err'); sm.textContent = t('err.yaml', err.reason, (err.mark?.line ?? 0) + 1); } return; }
    }
    if (ty === 'icon') { const p = root.getElementById('pv_' + k); if (p) p.innerHTML = I(icon(f.value.trim() || DEF[k], '', 'help'), 26); }
    if (ty === 'device' || ty === 'select') return put(k, f.value);
    if (ty === 'entity') { const h = $('insp').querySelector(`[data-hint="${k}"]`), v = f.value.trim(); if (h) { h.innerHTML = entHint(v); hydrate(h); } if (root.activeElement === f) entOpen(f); }
    put(k, f.value.trim() ? f.value.trim() : '');
  });
  $('insp').addEventListener('focusin', e => { if (e.target.dataset?.t === 'entity') { entOpen(e.target, true); e.target.select(); } });
  $('insp').addEventListener('focusout', e => { if (ePick && e.target === ePick.f) entClose(); });
  $('insp').addEventListener('mousedown', e => { const o = e.target.closest('[data-pick]'); if (o) { e.preventDefault(); entPick(o.dataset.pick); } else if (e.target.closest('.el')) e.preventDefault(); });
  $('insp').addEventListener('keydown', e => {
    if (!ePick || e.target !== ePick.f) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); entMove(e.key === 'ArrowDown' ? 1 : -1); }
    else if (e.key === 'Enter') { e.preventDefault(); const x = ePick.L[ePick.a] || (ePick.L.length === 1 && ePick.L[0]); if (x) entPick(x.e); else entClose(); }
    else if (e.key === 'Escape') { e.preventDefault(); entClose(); }
  });
  $('bSave').addEventListener('click', save);
  $('bDiscard').addEventListener('click', () => { if (isNew) { AUTOS.length ? openAuto(AUTOS[0].id) : startNew(); } else openAuto(curId); });
  root.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); save(); } });
  $('yamlBox').addEventListener('toggle', out);
  $('bCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(YAML.dump(buildConfig(), {lineWidth: -1})); toast(t('toast.copied')); } catch (e) { toast(t('toast.copy_failed')); } });
  const dlg = $('dlg');
  $('bImport').addEventListener('click', () => { $('dIn').value = ''; $('dErr').textContent = ''; dlg.showModal(); });
  $('dCancel').addEventListener('click', () => dlg.close());
  $('dOk').addEventListener('click', () => {
    let y; try { y = YAML.load($('dIn').value); } catch (err) { $('dErr').textContent = t('err.yaml', err.reason, (err.mark?.line ?? 0) + 1); return; }
    if (!y || typeof y !== 'object') { $('dErr').textContent = t('err.no_content'); return; }
    const inp = y.use_blueprint ? y.use_blueprint.input : y.input || y;
    S = {alias: y.alias || S.alias, description: y.description ?? S.description, inputs: clone(inp || {})};
    dlg.close(); setDirty(true); all();
    const unk = Object.keys(S.inputs).filter(k => !KT[k]);
    toast(t('toast.imported', Object.keys(S.inputs).length) + (unk.length ? ' · ' + t('toast.unknown', unk.slice(0,3).join(', ')) : ''));
  });
  window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('v'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('v'), 3200); };

  function applyStatic() {
    root.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    root.querySelectorAll('[data-i18n-aria]').forEach(n => n.setAttribute('aria-label', t(n.dataset.i18nAria)));
    $('lang').innerHTML = Object.entries(I18N).sort((a,b) => a[1]._name.localeCompare(b[1]._name)).map(([k,v]) => `<option value="${k}" ${k === LANG ? 'selected' : ''}>${esc(v._name)}</option>`).join('');
    $('dIn').placeholder = t('dlg.placeholder');
  }
  $('lang').addEventListener('change', e => {
    LANG = e.target.value; try { localStorage.setItem('nspee-lang', LANG); } catch (err) {}
    for (const k in dlCache) delete dlCache[k];
    applyStatic();
    if (MD) { buildSchema(MD); fillAutoSelect(); setDirty(dirty); all(); }
  });
  applyStatic();
  $('msg').textContent = t('msg.loading');
  let pend = false, lastStates = null;
  setInterval(() => { if (!$('app').hidden && (cur.view === 'home' || cur.sub === 'ss')) draw(); }, 30000);
  loadAll();
  loadSel();
  return {
    onHass() {
      const s = H().states; if (s === lastStates || pend || !S) return; lastStates = s; pend = true;
      setTimeout(() => { pend = false; if (live && !$('app').hidden) draw(); $('insp').querySelectorAll('ha-selector').forEach(e => { e.hass = H(); }); }, 1000);
    },
  };
}
