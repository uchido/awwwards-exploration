import re,sys
css=open('ref/original.css').read()
# tokenize top-level rules and media queries
def rules(css):
    i=0;n=len(css);out=[]
    while i<n:
        if css[i]=='@' and css.startswith('@media',i):
            j=css.index('{',i);depth=0;k=j
            while k<n:
                if css[k]=='{':depth+=1
                elif css[k]=='}':
                    depth-=1
                    if depth==0:break
                k+=1
            out.append(('media',css[i:j].strip(),css[j+1:k]))
            i=k+1
        elif css[i]=='@':
            j=css.index('}',i);out.append(('at',css[i:j+1],''));i=j+1
        else:
            j=css.find('{',i)
            if j<0:break
            sel=css[i:j].strip()
            k=css.index('}',j)
            out.append(('rule',sel,css[j+1:k]))
            i=k+1
    return out
def emit(prefixes, media_only=None):
    for kind,a,b in rules(css):
        if kind=='rule' and any(a.startswith(p) or (', '+p) in a for p in prefixes):
            print(a+'{'+b+'}')
        elif kind=='media':
            inner=[]
            for k2,a2,b2 in rules(b):
                if k2=='rule' and any(a2.startswith(p) or (', '+p) in a2 for p in prefixes):
                    inner.append(a2+'{'+b2+'}')
            if inner:
                print(a+'{')
                print('\n'.join(inner))
                print('}')
if __name__=='__main__':
    emit(sys.argv[1:])
