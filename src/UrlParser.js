/**
 *｜--------------------------------------------------------------------------
 *｜Author     : 1045998323@qq.com
 *｜Class      : UrlParser
 *｜CreateTime ：2024/12/13 15:36
 *｜Notes      : URL解析器类
 *｜--------------------------------------------------------------------------
 */

/**
 * URL解析器类
 * 用于解析URL的各个组成部分，兼容H5和APP环境
 */
class UrlParser {
    /**
     * 构造函数
     * @param {string} url - 要解析的URL字符串
     */
    constructor(url) {
        if (!url) {
            // #ifdef H5
            // url = window.location.href;
            // #endif
            // #ifdef APP-PLUS
            // APP环境下需要传入URL
            // #endif
        }

        this.url = url;
        this.parsedData = this.parseUrl(url);
    }

    /**
     * 解析URL，包括协议、域名、路径、查询参数以及hash部分
     * 兼容H5和APP环境
     * @param {string} urlString - 要解析的URL字符串
     * @returns {Object} - 包含URL各部分信息的对象
     */
    parseUrl(urlString) {
        // 验证输入是否为字符串
        if (typeof urlString !== 'string') {
            throw new Error('URL必须是字符串');
        }

        // 初始化返回结果
        const result = {
            isValid: false,
            origin: '',
            protocol: '',
            hostname: '',
            port: '',
            pathname: '', // URL路径部分
            search: '', // 查询字符串
            searchParams: {},
            hash: '',
            hashPath: '',
            hashQuery: '', // hash中的查询字符串
            hashParams: {},
            params: {} // 合并后的参数
        };
        // 处理空字符串
        if (!urlString || urlString.trim() === '') {
            return result;
        }

        try {
            // 手动解析URL，确保兼容H5和APP
            let urlToParse = urlString.trim();

            // 判断是否为完整URL（包含协议）
            if (
                urlToParse.startsWith('http://') ||
                urlToParse.startsWith('https://')
            ) {
                result.isValid = true;

                // 解析协议
                const protocolMatch = urlToParse.match(/^https?:\/\//);
                if (protocolMatch) {
                    result.protocol = protocolMatch[0];
                    urlToParse = urlToParse.substring(protocolMatch[0].length);
                }

                // 解析域名和端口
                const hostMatch = urlToParse.match(/^([^/?#]*)/);
                if (hostMatch) {
                    const host = hostMatch[1];
                    result.hostname = host.split(':')[0];
                    result.port = host.split(':')[1] || '';
                    urlToParse = urlToParse.substring(host.length);
                    result.origin = result.protocol + host;
                }

                // 解析路径部分
                const pathMatch = urlToParse.match(/^([^?#]*)/);
                if (pathMatch) {
                    result.pathname = pathMatch[1];
                    urlToParse = urlToParse.substring(pathMatch[1].length);
                }

                // 解析查询参数
                if (urlToParse.startsWith('?')) {
                    const searchEndIndex =
                        urlToParse.indexOf('#') !== -1
                            ? urlToParse.indexOf('#')
                            : urlToParse.length;
                    const searchStr = urlToParse.substring(0, searchEndIndex);
                    result.search = searchStr; // 保存查询字符串
                    urlToParse = urlToParse.substring(searchEndIndex);

                    // 解析查询参数键值对
                    if (searchStr.length > 1) {
                        const searchPart = searchStr.substring(1);
                        const pairs = searchPart.split('&');
                        pairs.forEach(pair => {
                            const [key, value = ''] = pair.split('=');
                            if (key) {
                                result.searchParams[decodeURIComponent(key)] =
                                    decodeURIComponent(value);
                            }
                        });
                    }
                }

                // 解析hash部分
                if (urlToParse.startsWith('#')) {
                    result.hash = urlToParse;
                    const hashContent = urlToParse.substring(1);

                    // 分离hash路径和hash查询参数
                    const hashParts = hashContent.split('?');
                    result.hashPath = hashParts[0];

                    if (hashParts[1]) {
                        result.hashQuery = '?' + hashParts[1]; // 保存hash中的查询字符串
                        // 解析hash查询参数
                        const hashParamPairs = hashParts[1].split('&');
                        hashParamPairs.forEach(pair => {
                            const [key, value = ''] = pair.split('=');
                            if (key) {
                                result.hashParams[decodeURIComponent(key)] =
                                    decodeURIComponent(value);
                            }
                        });
                    }
                }
            }
            // 处理相对路径URL（可能包含hash）
            else {
                result.isValid = false;

                // 解析路径部分
                const pathEndIndex =
                    urlToParse.indexOf('?') !== -1
                        ? urlToParse.indexOf('?')
                        : urlToParse.indexOf('#') !== -1
                            ? urlToParse.indexOf('#')
                            : urlToParse.length;
                result.pathname = urlToParse.substring(0, pathEndIndex);
                urlToParse = urlToParse.substring(pathEndIndex);

                // 解析查询参数
                if (urlToParse.startsWith('?')) {
                    const searchEndIndex =
                        urlToParse.indexOf('#') !== -1
                            ? urlToParse.indexOf('#')
                            : urlToParse.length;
                    const searchStr = urlToParse.substring(0, searchEndIndex);
                    result.search = searchStr; // 保存查询字符串
                    urlToParse = urlToParse.substring(searchEndIndex);

                    // 解析查询参数键值对
                    if (searchStr.length > 1) {
                        const searchPart = searchStr.substring(1);
                        const pairs = searchPart.split('&');
                        pairs.forEach(pair => {
                            const [key, value = ''] = pair.split('=');
                            if (key) {
                                result.searchParams[decodeURIComponent(key)] =
                                    decodeURIComponent(value);
                            }
                        });
                    }
                }

                // 解析hash部分
                if (urlToParse.startsWith('#')) {
                    result.hash = urlToParse;
                    const hashContent = urlToParse.substring(1);

                    // 分离hash路径和hash查询参数
                    const hashParts = hashContent.split('?');
                    result.hashPath = hashParts[0];

                    if (hashParts[1]) {
                        result.hashQuery = '?' + hashParts[1]; // 保存hash中的查询字符串
                        // 解析hash查询参数
                        const hashParamPairs = hashParts[1].split('&');
                        hashParamPairs.forEach(pair => {
                            const [key, value = ''] = pair.split('=');
                            if (key) {
                                result.hashParams[decodeURIComponent(key)] =
                                    decodeURIComponent(value);
                            }
                        });
                    }
                }
            }
            // 先复制searchParams
            Object.keys(result.searchParams).forEach(key => {
                result.params[key] = result.searchParams[key];
            });

            // 再复制hashParams，hashParams会覆盖同名的searchParams
            Object.keys(result.hashParams).forEach(key => {
                result.params[key] = result.hashParams[key];
            });
            return result;
        } catch (error) {
            console.error('URL解析错误:', error);
            result.isValid = false;
            return result;
        }
    }

    /**
     * 获取解析后的数据
     * @returns {Object} 解析结果对象
     */
    getData() {
        return this.parsedData;
    }

    /**
     * 获取指定的解析结果字段
     * @param {string} field - 字段名
     * @returns {*} 字段值
     */
    get(field) {
        return this.parsedData[field];
    }

    /**
     * 检查URL是否有效
     * @returns {boolean} URL是否有效
     */
    isValid() {
        return this.parsedData.isValid;
    }

    /**
     * 获取查询参数
     * @param {string} key - 参数名（可选）
     * @returns {*} 所有查询参数或指定参数的值
     */
    getSearchParams(key) {
        if (key) {
            return this.parsedData.searchParams[key];
        }
        return this.parsedData.searchParams;
    }

    /**
     * 获取hash参数
     * @param {string} key - 参数名（可选）
     * @returns {*} 所有hash参数或指定参数的值
     */
    getHashParams(key) {
        if (key) {
            return this.parsedData.hashParams[key];
        }
        return this.parsedData.hashParams;
    }

    /**
     * 获取合并后的参数
     * @param {string} key - 参数名（可选）
     * @returns {*} 所有合并参数或指定参数的值
     */
    getParams(key) {
        if (key) {
            return this.parsedData.params[key];
        }
        return this.parsedData.params;
    }

    /**
     * 获取hash路径
     * @returns {string} hash路径
     */
    getHashPath() {
        return this.parsedData.hashPath;
    }

    /**
     * 获取完整hash
     * @returns {string} 完整hash
     */
    getHash() {
        return this.parsedData.hash;
    }

    /**
     * 获取域名
     * @returns {string} 域名
     */
    getHostname() {
        return this.parsedData.hostname;
    }

    /**
     * 获取协议
     * @returns {string} 协议
     */
    getProtocol() {
        return this.parsedData.protocol;
    }

    /**
     * 获取端口
     * @returns {string} 端口
     */
    getPort() {
        return this.parsedData.port;
    }

    /**
     * 获取源地址（协议+域名+端口）
     * @returns {string} 源地址
     */
    getOrigin() {
        return this.parsedData.origin;
    }

    /**
     * 获取URL参数
     * @param {string} key - 参数名
     * @returns {string|null} 参数值
     */
    getParam(key) {
        return this.getParams(key);
    }

    /**
     * 获取URL路径部分
     * @returns {string} URL路径
     */
    getPathname() {
        return this.parsedData.pathname;
    }

    /**
     * 获取查询字符串
     * @returns {string} 查询字符串
     */
    getSearch() {
        return this.parsedData.search;
    }

    /**
     * 获取hash中的查询字符串
     * @returns {string} hash中的查询字符串
     */
    getHashQuery() {
        return this.parsedData.hashQuery;
    }

    /**
     * 设置或更新searchParams中的参数
     * @param {string|Object} key - 参数名或参数对象
     * @param {string} [value] - 参数值（当key为字符串时使用）
     * @returns {UrlParser} 返回当前实例，支持链式调用
     */
    setSearchParam(key, value) {
        // 如果传入的是对象，则批量设置参数
        if (typeof key === 'object' && key !== null) {
            Object.keys(key).forEach(paramKey => {
                this.parsedData.searchParams[paramKey] = key[paramKey];
            });
        }
        // 如果传入的是字符串，则单独设置参数
        else if (typeof key === 'string') {
            this.parsedData.searchParams[key] = value;
        }

        // 更新合并后的参数
        this._updateParams();

        // 更新search字符串
        this._updateSearch();

        return this;
    }

    /**
     * 删除searchParams中的指定参数
     * @param {string} key - 要删除的参数名
     * @returns {UrlParser} 返回当前实例，支持链式调用
     */
    removeSearchParam(key) {
        if (
            typeof key === 'string' &&
            Object.prototype.hasOwnProperty.call(this.parsedData.searchParams, key)
        ) {
            delete this.parsedData.searchParams[key];

            // 更新合并后的参数
            this._updateParams();

            // 更新search字符串
            this._updateSearch();
        }

        return this;
    }

    /**
     * 更新合并后的参数
     * @private
     */
    _updateParams() {
        // 清空params
        this.parsedData.params = {};

        // 先复制searchParams
        Object.keys(this.parsedData.searchParams).forEach(key => {
            this.parsedData.params[key] = this.parsedData.searchParams[key];
        });

        // 再复制hashParams，hashParams会覆盖同名的searchParams
        Object.keys(this.parsedData.hashParams).forEach(key => {
            this.parsedData.params[key] = this.parsedData.hashParams[key];
        });
    }

    /**
     * 更新search字符串
     * @private
     */
    _updateSearch() {
        const searchParamsArray = [];
        Object.keys(this.parsedData.searchParams).forEach(key => {
            const encodedKey = encodeURIComponent(key);
            const encodedValue = encodeURIComponent(
                this.parsedData.searchParams[key]
            );
            searchParamsArray.push(`${encodedKey}=${encodedValue}`);
        });

        this.parsedData.search =
            searchParamsArray.length > 0 ? '?' + searchParamsArray.join('&') : '';
    }

    /**
     * 构建完整的URL字符串
     * @returns {string} 完整的URL字符串
     */
    toString() {
        let url = '';

        // 添加协议和域名
        if (this.parsedData.protocol && this.parsedData.hostname) {
            url += this.parsedData.protocol + this.parsedData.hostname;
            if (this.parsedData.port) {
                url += ':' + this.parsedData.port;
            }
        }

        // 添加路径
        if (this.parsedData.pathname) {
            url += this.parsedData.pathname;
        }

        // 添加查询参数
        if (this.parsedData.search) {
            url += this.parsedData.search;
        }

        // 添加hash
        if (this.parsedData.hash) {
            url += this.parsedData.hash;
        }

        return url;
    }
}

export default UrlParser;
